# Use an official Node image (Debian-based, good compatibility)
FROM node:20-bookworm

# Install useful tools you’ll likely need
RUN apt-get update && apt-get install -y --no-install-recommends \
    bash curl git ca-certificates tini \
  && rm -rf /var/lib/apt/lists/*

# Install Cline CLI globally
RUN npm install -g cline

# Create a non-root user (safer)
RUN useradd -ms /bin/bash dev
USER dev
WORKDIR /workspace

# Use tini as a proper init (handles signals)
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD [ "bash" ]
