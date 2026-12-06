---
title: "Blue-Green Deployment"
description: "Exploring the strategies and benefits of blue-green deployment patterns to ensure zero-downtime releases."
slug: "blue-green-deployment"
date: "2024-04-05"
tags: ['Deployment', 'DevOps', 'Reliability']
author: "Petrus Johannes Maas"
---

# Blue-Green Deployments with Kubernetes

## Overview

Blue-green deployment runs two versions of an application side by side. Blue is the current version and green is the new one. Traffic goes to one at a time, so a release is a single switch, and a rollback is the same switch in reverse.

This guide uses two Kubernetes Deployments and one Service. The Service selects pods by label, and changing that label moves all traffic between versions. No CI/CD pipeline is involved.

## Prerequisites

* A Kubernetes cluster (Kind, Minikube or a managed cluster)
* `kubectl` configured for that cluster
* Docker installed locally
* A Docker Hub account, or any other image registry

## 1. Create the app

Create a directory with a `server.sh` file. It answers every HTTP request with the version set in the `VERSION` environment variable:

```sh
#!/bin/sh
while true; do
  printf 'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\n\r\n%s\n' "$VERSION" | nc -l -p 8000
done
```

Add a `Dockerfile` next to it:

```dockerfile
FROM alpine:3.20
COPY server.sh /server.sh
RUN chmod +x /server.sh
EXPOSE 8000
CMD ["/server.sh"]
```

## 2. Build and push the image

Both versions use the same image. The manifests set a different `VERSION` for each. Replace `YOUR_DOCKER_USERNAME` with your Docker Hub username:

```sh
docker build -t YOUR_DOCKER_USERNAME/myapp:1.0 .
docker push YOUR_DOCKER_USERNAME/myapp:1.0
```

## 3. Create the manifests

Create a `manifests` directory with three files. Replace `YOUR_DOCKER_USERNAME` in the two Deployments.

`blue-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: blue-myapp
spec:
  replicas: 2
  selector:
    matchLabels:
      app: myapp
      replica: blue
  template:
    metadata:
      labels:
        app: myapp
        replica: blue
    spec:
      containers:
        - name: myapp
          image: YOUR_DOCKER_USERNAME/myapp:1.0
          env:
            - name: VERSION
              value: "v1"
          ports:
            - containerPort: 8000
```

`green-deployment.yaml` is the same file with `green` in place of `blue` and `v2` as the version:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: green-myapp
spec:
  replicas: 2
  selector:
    matchLabels:
      app: myapp
      replica: green
  template:
    metadata:
      labels:
        app: myapp
        replica: green
    spec:
      containers:
        - name: myapp
          image: YOUR_DOCKER_USERNAME/myapp:1.0
          env:
            - name: VERSION
              value: "v2"
          ports:
            - containerPort: 8000
```

`service.yaml` sends traffic to the blue pods:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  selector:
    app: myapp
    replica: blue
  ports:
    - port: 8000
      targetPort: 8000
```

## 4. Deploy the blue version

```sh
kubectl apply -f manifests/blue-deployment.yaml
kubectl apply -f manifests/service.yaml
```

## 5. Verify the deployment

In a second terminal, start a temporary curl pod:

```sh
kubectl run curl --image=alpine/curl:8.2.1 -n kube-system -it --rm -- sh
```

Inside the pod, request the Service once a second:

```sh
for i in `seq 1 1000`; do curl myapp.default:8000/; echo ""; sleep 1; done
```

The output shows `v1`.

## 6. Deploy the green version

```sh
kubectl apply -f manifests/green-deployment.yaml
```

The curl terminal still prints `v1`, because the Service selects only blue pods.

## 7. Switch traffic to green

In `service.yaml`, change the selector from `replica: blue` to `replica: green`, then apply it:

```sh
kubectl apply -f manifests/service.yaml
```

The curl terminal now prints `v2`.

## 8. Roll back

Change the selector back to `replica: blue` and apply `service.yaml` again. The blue pods are still running, so the switch is immediate.

## Cleanup

```sh
kubectl delete deployment green-myapp
kubectl delete deployment blue-myapp
kubectl delete service myapp
```

## Next steps

* Add a CI/CD pipeline to build images and apply manifests
* Route traffic through an Ingress
* Add readiness probes so the Service only switches to healthy pods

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
