---
title: "The Message Was the Easy Part"
description: "What it took to turn a WhatsApp Web session into an API that n8n could safely retry."
date: 2026-08-04
updated: 2026-12-23
author: Nicolas Del Rosario
language: en
alternate: /blog/whatsapp-n8n-server/
published: true
---

Sending a WhatsApp message from [n8n](https://n8n.io/) takes one HTTP request. The first time it works, the project looks finished. Then the workflow retries, the session is not ready yet, or the process restarts after queuing a broadcast. At that point, the message is no longer the interesting part.

I built [WhatsApp n8n Server](https://github.com/nicolasdelrosario/whatsapp-n8n-server) to turn a WhatsApp Web session into an interface a workflow could query and retry. It does not hide the fragility of that session. It turns it into explicit states, contracts, and limits.

## WhatsApp is not always ready

The server uses `whatsapp-web.js`. On first startup, it displays a QR code that must be scanned from a phone; after that, it keeps the session locally or in PostgreSQL through `RemoteAuth`. If the session is local and its Docker volume is deleted, you have to authenticate again. That one detail already separates a demo from something a person can operate.

It also meant separating two questions that sound alike but are not: is the process responding, and can WhatsApp send a message? The liveness endpoint answers the first. The readiness endpoint only succeeds when the main session can handle traffic. n8n does not have to guess whether it can proceed: it can check state before running an operation.

The API uses `x-api-key`, but the point is not to add a barrier by default. It gives n8n a conventional HTTP interface while the server handles the browser, the session, and their transitions.

The first version handled a single session. The same server now supports several named ones, such as one for sales and another for support. Each has its own QR code, state, and routes under `/instances`. If one is offline, sending a message through it returns `503` with `Retry-After`, not a success that never happened.

## n8n retries

Retries are a good idea until they repeat something that should only happen once. A workflow can send a notification again, create a second broadcast, or repeat an operation tied to an order.

Protected `POST` requests therefore accept `Idempotency-Key`. If n8n repeats the same request with the same key and body, it gets the original response. Reusing that key with a different body returns `409 Conflict`. The key can come from an n8n execution ID or a business operation: something stable that survives an attempt.

Keys are kept for 24 hours. At first they lived only in memory and disappeared with the process. With PostgreSQL configured, they now survive a restart.

One uncomfortable case remains: the process crashes after accepting the request and before saving the response. Nobody knows whether the message went out. In that case, with PostgreSQL, repeating the same key returns `409` instead of sending again. The server would rather admit it does not know the outcome than risk a duplicate. If WhatsApp was offline and the send was never attempted, it releases the key so n8n can retry with the same one.

## A broadcast takes time

Sending a message to one hundred recipients should not leave an HTTP request open until the final delivery. `POST /broadcast-message` creates a job and returns a `jobId`. The workflow can save that identifier, move on, and query the result later.

The queue processes recipients sequentially, removes duplicates after normalizing numbers, and observes a configurable delay. Again, the boundary matters. Without PostgreSQL, the queue lives in memory and jobs are lost if the process crashes. For a small automation, that keeps complexity down.

With PostgreSQL, pending jobs survive a restart and wait until their session is ready again. A job interrupted halfway through is not resumed: it is marked `failed`, with a warning that some recipients may already have received the message. Resuming it would be more convenient, but it could message the same person twice.

## An attachment needs limits

The server also sends images, audio, video, and documents from a URL. It looks like one more parameter, but a URL the server downloads is also a way to ask it to visit addresses inside its own network.

That is why `mediaUrl` only accepts HTTP(S) addresses that resolve to a public IPv4 and does not follow redirects. The download is cut off if it takes too long or exceeds the configured size.

## A webhook needs proof

The integration works in the other direction as well. When a message arrives, the server can send it to an n8n webhook. If it carries an attachment, the event includes an identifier for downloading it later. The same webhook reports status changes for sent messages. But a private URL does not prove where an event came from.

Every delivery carries an HMAC SHA-256 signature calculated from the original JSON body using an operator-provided secret. The receiver must verify it before processing the content. Transient errors are retried, but authenticity remains the consumer's responsibility.

That boundary mattered more than another feature. Without it, an endpoint that responds to incoming messages cannot distinguish a real event from a fabricated request.

## What it does not solve

WhatsApp Web is not an official WhatsApp API. This project depends on its availability and behaviour. It does not include templates and is designed for a single replica: two processes must not share the same sessions or tables. Webhooks are retried inside the process, so a restart can interrupt a delivery. Incoming attachments are stored on disk, not in PostgreSQL.

That does not make the server accidentally incomplete. It defines its scope. The work was not making one message leave once. It was making the next failure observable, the next retry non-duplicating, and the next limit visible instead of buried inside a workflow.

[View WhatsApp n8n Server on GitHub](https://github.com/nicolasdelrosario/whatsapp-n8n-server)
