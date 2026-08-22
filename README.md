# Akarsh Jain — Personal Portfolio & Blog

Modern personal portfolio and developer website built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **SST v3 (`sst.aws.Nextjs`)**.

## 🚀 Features

- **About & Bio**: Overview of work at DEFX Singapore, Bengaluru, software & custom hardware interests.
- **Dynamic Star Counters**: Live GitHub stargazers count for open-source repositories using Next.js ISR.
- **Developer Utilities**: Fast, zero-footprint CLI tools (`fish-pwstore`, `fish-secretstore`, `fish-filecrypt`).
- **Custom Keyboards**: Hardware, PCB design, and ZMK firmware configuration highlights.
- **SST v3 Infrastructure**: Serverless AWS deployment ready with OpenNext and CloudFront/Lambda architecture.

## 🛠️ Development

Run the local Next.js dev server:

```bash
bun run dev
```

Build for production:

```bash
bun run build
```

## ☁️ Deploy with SST

Deploy to AWS development stage:

```bash
bun run sst:dev
```

Deploy to AWS production stage:

```bash
bun run sst:deploy
```
