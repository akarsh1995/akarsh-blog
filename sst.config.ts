// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />

const name = "akarsh-blog";

export default $config({
  app(input) {
    return {
      name,
      // removal: input?.stage === "prod" ? "retain" : "remove",
      // protect: ["prod"].includes(input?.stage),
      home: "aws",
      providers: {
        aws: {
          profile: process.env.AWS_ACCESS_KEY_ID ? undefined : "zapkeyz-dev",
        },
      },
    };
  },

  async run() {
    const site = new sst.aws.Nextjs("BlogSite", {
      path: "./",
      environment: {
        NEXT_PUBLIC_SITE_NAME: "Akarsh Jain",
      },
    });

    return {
      url: site.url,
    };
  },
});
