---
title: "Serving a Static Page with Python and systemd"
description: "Running Python's built-in http.server as a systemd service on Debian 13 to serve a single HTML page."
slug: "serving-a-static-page-with-python-and-systemd"
date: "2026-11-26"
tags: ['Debian', 'Linux', 'systemd', 'Python']
author: "Petrus Johannes Maas"
---
# Serving a Static Page with Python and systemd

## Overview

Python ships with a small web server, `http.server`, that serves the files in a folder over HTTP. Running it as a systemd service makes it start at boot and restart if it crashes. This setup uses Debian 13 (Trixie), but any distribution with systemd works the same way.

The service is called `mock-page`. It runs as its own unprivileged user and serves on port 8080.

### File layout

```
/opt/mock-page/
  index.html                       # The page the server returns
/etc/systemd/system/
  mock-page.service              # systemd unit that runs the server
```

### Install dependencies

Debian usually has Python installed already. On a minimal install, add it with:

```bash
sudo apt update && sudo apt install -y python3
```

### Create the service user and folder

```bash
sudo useradd --system --no-create-home --shell /usr/sbin/nologin mock-page
sudo mkdir -p /opt/mock-page
```

The `mock-page` user has no home folder and no login shell. If someone finds a flaw in the server, they get the permissions of this user and nothing more.

### Create the page

`/opt/mock-page/index.html`:

```bash
sudo tee /opt/mock-page/index.html > /dev/null << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Welcome</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui, sans-serif;
      background: #fafafa;
      color: #18181b;
    }
    .card {
      padding: 2rem 3rem;
      border: 1px solid #e4e4e7;
      border-radius: 0.75rem;
      background: #fff;
      text-align: center;
    }
    p { color: #71717a; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Welcome</h1>
    <p>This page is served by Python's http.server.</p>
  </div>
</body>
</html>
EOF
```

The quoted `'EOF'` stops the shell from expanding anything inside the heredoc, so the HTML lands in the file exactly as written.

Make the files readable by the service user:

```bash
sudo chmod 755 /opt/mock-page
sudo chmod 644 /opt/mock-page/index.html
```

### Create the service

`/etc/systemd/system/mock-page.service`:

```bash
sudo tee /etc/systemd/system/mock-page.service > /dev/null << 'EOF'
[Unit]
Description=Static page server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=mock-page
Group=mock-page
WorkingDirectory=/opt/mock-page
ExecStart=/usr/bin/python3 -m http.server 8080 --bind 0.0.0.0 --directory /opt/mock-page
Restart=on-failure
RestartSec=5

NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
```

`ExecStart` runs the server on port 8080 and points it at `/opt/mock-page`. `Restart=on-failure` tells systemd to start it again five seconds after a crash. The last four lines in `[Service]` lock the process down. `ProtectSystem=strict` makes the whole file system read-only for the service, which is fine because the server only reads files.

### Start it

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mock-page
```

`daemon-reload` makes systemd read the new unit file. `enable --now` starts the service and sets it to start at boot.

### Try it

Check that the service is running:

```bash
sudo systemctl status mock-page
```

```
● mock-page.service - Static page server
     Loaded: loaded (/etc/systemd/system/mock-page.service; enabled; preset: enabled)
     Active: active (running)
```

Request the page:

```bash
curl http://localhost:8080
```

The response is the contents of `index.html`. From another machine, open `http://<server-ip>:8080` in a browser.

Follow the request log with:

```bash
journalctl -u mock-page -f
```

## Where to go from here

- Edit `/opt/mock-page/index.html` to change the page. The server reads the file on every request, so you don't need to restart the service.
- Add images, CSS or JavaScript files to `/opt/mock-page/` and reference them by file name, for example `<img src="logo.png">`.
- To serve on port 80, change `8080` to `80` in `ExecStart` and add `AmbientCapabilities=CAP_NET_BIND_SERVICE` under `[Service]`. Ports below 1024 need this capability when the service runs as a normal user. Run `sudo systemctl daemon-reload && sudo systemctl restart mock-page` afterwards.
- If you run ufw, open the port with `sudo ufw allow 8080/tcp`.
- `http.server` has no HTTPS, and the Python docs advise against using it in production. It suits internal screens and test pages. For public traffic, put the files behind nginx or Caddy instead.

**Disclaimer & Intent**:
This project was developed for research and portfolio purposes. The
primary goal is to explore architectural patterns and software systems.
It is provided for educational and demonstration purposes.

**License**:
Copyright © 2026 [Petrus Johannes Maas](https://github.com/petrusjohannesmaas)
Licensed under the Apache License, Version 2.0. You may obtain a copy of the License at:
http://www.apache.org/licenses/LICENSE-2.0

**Third-Party Attribution**:
All included dependencies and libraries are the property of their respective owners and are used according to their original licensing terms.