---
title: "El mensaje era la parte fácil"
description: "Qué hizo falta para convertir una sesión de WhatsApp Web en una API que n8n pudiera reintentar sin duplicar acciones."
date: 2026-08-04
updated: 2026-12-23
author: Nicolas Del Rosario
language: es
alternate: /en/blog/whatsapp-n8n-server/
published: true
---

Enviar un mensaje de WhatsApp desde [n8n](https://n8n.io/) requiere una petición HTTP. La primera vez que funciona, el proyecto parece terminado. Después el workflow reintenta, la sesión todavía no está lista o el proceso se reinicia después de crear un broadcast. En ese momento, el mensaje deja de ser lo interesante.

Construí [WhatsApp n8n Server](https://github.com/nicolasdelrosario/whatsapp-n8n-server) para convertir una sesión de WhatsApp Web en una interfaz que un workflow pudiera consultar y reintentar. No intenta esconder la fragilidad de la sesión: la convierte en estados, contratos y límites explícitos.

## WhatsApp no siempre está listo

El servidor usa `whatsapp-web.js`. En el primer arranque muestra un QR que hay que escanear desde el teléfono; después conserva la sesión localmente o en PostgreSQL con `RemoteAuth`. Si la sesión es local y se borra su volumen de Docker, hay que autenticar otra vez. Ese detalle ya separa una demo de un servicio que alguien puede operar.

También obligó a separar dos preguntas que parecen iguales, pero no lo son: si el proceso responde y si WhatsApp puede enviar mensajes. El endpoint de liveness responde a la primera. El de readiness solo devuelve éxito cuando la sesión principal está preparada. n8n no necesita adivinar si puede continuar: puede consultar el estado antes de ejecutar una operación.

La API está protegida con `x-api-key`, pero el punto no es añadir una barrera por defecto. Es dar a n8n una interfaz HTTP normal mientras el servidor se hace cargo del navegador, la sesión y sus transiciones.

La primera versión manejaba una sola sesión. Ahora el mismo servidor admite varias con nombre, por ejemplo una para ventas y otra para soporte. Cada una tiene su QR, su estado y sus rutas bajo `/instances`. Si una está desconectada, enviar un mensaje por ella devuelve `503` con `Retry-After`, no un éxito que nunca ocurrió.

## n8n reintenta

Los reintentos son una buena idea hasta que repiten una acción que no debía repetirse. Un workflow puede volver a enviar una notificación, crear un segundo broadcast o ejecutar dos veces una operación asociada a un pedido.

Por eso los `POST` protegidos aceptan `Idempotency-Key`. Si n8n repite la misma petición con la misma clave y el mismo cuerpo, recibe la respuesta original. Si reutiliza la clave con otro cuerpo, recibe `409 Conflict`. La clave puede derivarse de un ID de ejecución de n8n o de una operación de negocio: algo estable que el workflow conserve entre intentos.

Las claves se conservan 24 horas. Al principio vivían solo en memoria y desaparecían con el proceso. Con PostgreSQL configurado, ahora sobreviven a un reinicio.

Queda un caso incómodo: el proceso cae después de aceptar la petición y antes de guardar la respuesta. Nadie sabe si el mensaje salió. En ese caso, con PostgreSQL, repetir la misma clave devuelve `409` en lugar de enviar otra vez. El servidor prefiere admitir que no conoce el resultado antes que arriesgar un duplicado. Si WhatsApp estaba desconectado y el envío ni siquiera se intentó, libera la clave para que n8n pueda reintentar con la misma.

## Un broadcast necesita tiempo

Mandar un mensaje a cien destinatarios no debería dejar una petición HTTP abierta hasta el último envío. `POST /broadcast-message` crea un trabajo y devuelve un `jobId`. El workflow puede guardar ese identificador, continuar y consultar el resultado más tarde.

La cola procesa los destinatarios secuencialmente, elimina duplicados después de normalizar los números y respeta un retraso configurable. De nuevo, el límite importa. Sin PostgreSQL, la cola vive en memoria y los trabajos se pierden si el proceso cae. Para una automatización pequeña, esa decisión reduce complejidad.

Con PostgreSQL, los trabajos pendientes sobreviven al reinicio y esperan a que su sesión vuelva a estar lista. Uno interrumpido a mitad del envío no se reanuda: queda marcado como `failed`, con el aviso de que algunos destinatarios pudieron haber recibido el mensaje. Reanudarlo sería más cómodo, pero podría escribir dos veces a la misma persona.

## Un adjunto necesita límites

El servidor también envía imágenes, audio, video y documentos a partir de una URL. Parece un parámetro más, pero una URL que el servidor descarga es también una forma de pedirle que visite direcciones de su propia red.

Por eso `mediaUrl` solo acepta direcciones HTTP(S) que resuelvan a una IPv4 pública y no sigue redirecciones. La descarga se corta si tarda demasiado o supera el tamaño configurado.

## Un webhook necesita prueba

La integración también recibe mensajes. Cuando llega uno, el servidor puede enviarlo a un webhook de n8n. Si trae un adjunto, el evento incluye un identificador para descargarlo después. El mismo webhook avisa cuando cambia el estado de un mensaje enviado. Pero una URL privada no demuestra de dónde salió el evento.

Cada entrega lleva una firma HMAC SHA-256 calculada sobre el cuerpo JSON original con un secreto del operador. El receptor debe verificarla antes de procesar el contenido. Los errores transitorios se reintentan, pero verificar autenticidad sigue siendo responsabilidad de quien consume el webhook.

Esa frontera era más importante que añadir otra capacidad. Sin ella, un endpoint que reacciona a mensajes entrantes no sabe distinguir un evento legítimo de una petición fabricada.

## Lo que no resuelve

WhatsApp Web no es una API oficial de WhatsApp. Este proyecto depende de su disponibilidad y comportamiento. No incluye plantillas y está pensado para una sola réplica: dos procesos no deben compartir las mismas sesiones ni las mismas tablas. Los webhooks se reintentan dentro del proceso, así que un reinicio puede interrumpir una entrega. Los adjuntos recibidos se guardan en disco, no en PostgreSQL.

Eso no convierte al servidor en una solución incompleta por accidente. Define su alcance. El trabajo no consistía en hacer que un mensaje saliera una vez. Consistía en que el siguiente fallo fuera observable, que el siguiente retry no duplicara una acción y que el siguiente límite no quedara escondido detrás de un workflow.

[Ver WhatsApp n8n Server en GitHub](https://github.com/nicolasdelrosario/whatsapp-n8n-server)
