---
title: "Basic Dockerfile"
description: "An introductory look at creating essential Dockerfiles for standard application environments."
slug: "basic-dockerfile"
date: "2024-03-22"
tags: ['Docker', 'Containers', 'Beginner']
author: "Petrus Johannes Maas"
---

# Basic Dockerfile

This guide builds a small Docker image that prints "Hello, Captain!" with the active user and the date, then exits.

## Prerequisites

Docker must be installed. Installation steps are in the [Docker documentation](https://docs.docker.com/get-started/get-docker/).

## Create the Dockerfile

Create an empty directory and add a file named `Dockerfile`:

```dockerfile
FROM alpine:3.20

CMD ["sh", "-c", "echo \"Hello, Captain! User: $(whoami) | Date: $(date)\""]
```

`FROM` sets the base image. `CMD` sets the command that runs when the container starts. The shell expands `$(whoami)` and `$(date)` at run time, so the output changes on every run.

## Build the image

Run this in the directory that holds the Dockerfile:

```sh
docker build -t hello-captain .
```

## Run the container

The `--rm` flag deletes the container when it exits:

```sh
docker run --rm hello-captain
```

The output looks like this:

```
Hello, Captain! User: root | Date: Fri Dec  4 08:00:00 UTC 2026
```

## Disclaimer & Intent 

This project was developed for **research and portfolio purposes**. The
primary goal is to explore architectural patterns and software systems.
It is provided for educational and demonstration purposes.

## License
Copyright © 2026 [Petrus Johannes Maas](https://github.com/petrusjohannesmaas)

Licensed under the **Apache License, Version 2.0**. You may obtain a copy of the License at:
http://www.apache.org/licenses/LICENSE-2.0

### Third-Party Attribution
All included dependencies and libraries are the property of their respective owners and are used according to their original licensing terms.
