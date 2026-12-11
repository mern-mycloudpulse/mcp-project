<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Website inquiry API

Run `npm install` and `npm run dev` for local development. Set the server-side database settings and `ADMIN_SESSION_SECRET` in `.env.local` using `.env.example` as a reference. Use a separate local MariaDB instance with the `cpb_contact_inquiries` and `cpb_admin_users` tables.

- `POST /api/inquiries` accepts JSON or multipart form data with `full_name`, `email`, `message` and optional `country_code`, `mobile`, and `budget`. Multipart can include one PDF, DOC, or DOCX in the `attachment` field, under 10 MiB.
- `POST /api/admin/session` takes `email`, `password` and optional `remember`. `DELETE /api/admin/session` clears the browser session.
- `GET /api/admin/inquiries?page=1&limit=25` requires that session and accepts an optional `status` filter.

Before starting the app, apply `migrations/001_inquiry_email_jobs.sql` to the configured MariaDB database and ensure `cpb_contact_inquiries` uses InnoDB. The API saves the inquiry and its two email jobs in one transaction and the form redirects to `/thank-you` without waiting for SMTP. Existing inquiries are excluded from the queue.

The long-running Next.js Node process polls the queue every five seconds. It sends an inquiry summary to `CONTACT_TO_EMAIL` and a personalized welcome email to the submitter. A failed delivery is retried after one, five, and fifteen minutes. Each email has its own delivery status in `admin_email_status` or `user_email_status`. A `sent` status means SMTP accepted the message. If the process stops after SMTP accepts a message and before MariaDB records the result, that job may be sent again when its lease expires.

### Server cron

If your hosting panel provides cron, each run processes up to five due inquiry email jobs and, when `CAREER_TO_EMAIL` is configured, up to five due career email jobs. Use `INQUIRY_EMAIL_CRON_SECRET` from the private production environment, or generate a new random value of at least 32 characters. On the server, create a private curl config outside the web root with file permissions `600` and the following settings. Replace the URL and secret with your production values.

```text
url = "https://mycloudpulse.com/api/internal/inquiry-email"
request = "POST"
header = "Authorization: Bearer REPLACE_WITH_PRODUCTION_CRON_SECRET"
```

In the hosting panel, schedule this command every minute. Replace the path with the absolute path to your curl config.

```cron
* * * * * /usr/bin/curl --silent --show-error --fail --max-time 60 --config /absolute/private/path/inquiry-email.curl
```

Once the cron command returns HTTP 200, set `INQUIRY_EMAIL_WORKER=cron` in production and restart Next.js. The response reports how many messages were sent, scheduled for retry, or marked failed. Counts of zero mean there was no due work. SMTP failure codes are logged by the Next.js process. Cron processes due jobs and leaves completed or exhausted jobs alone.

To sign in at `/cpadmin`, use an active admin row with `is_deleted = 0`, a unique email among active admins, and a bcrypt password hash in `user_password`.

Set `INQUIRY_UPLOAD_DIR` in production to a persistent absolute path outside the web root, for example `/home/mycloudpulse/private/inquiry-files`. Give the Node process read and write access and allow at least an 11 MiB request body at the reverse proxy. The app records the original name and a relative storage key in the existing attachment columns. The portal downloads files through an authenticated route. If you run multiple Next.js instances, they must share the directory.

For deployment, supply the production values through the deployment environment or a private `.env.production` file. Keep local dotenv files off the deployment host because Next.js loads `.env.local` ahead of `.env.production`. Set `DB_HOST` from the production app's perspective, serve the portal over HTTPS, and apply rate limits to the inquiry and sign-in endpoints at the reverse proxy. The database account needs SELECT, INSERT, and permission to UPDATE `admin_email_status` and `user_email_status` on `cpb_contact_inquiries`, SELECT on `cpb_admin_users`, and SELECT, INSERT, and UPDATE on `cpb_inquiry_email_jobs`. Run `npm run build` followed by `npm start` and keep the Node process running so it can process retries.

### Career applications

Apply `migrations/002_career_applications.sql` to the existing InnoDB `cpb_career` table. Set `CAREER_TO_EMAIL=hr@mycloudpulse.com` in the server environment and restart the app. Use the existing SMTP settings and email cron job. The app account needs SELECT and INSERT on `cpb_career`, UPDATE on its `hr_email_status` column, and SELECT, INSERT, and UPDATE on `cpb_career_email_jobs`.

The career form accepts one PDF résumé up to 4 MiB. It saves the application and queues one HR notification in the same transaction. Résumés are saved in the `career` subdirectory of `INQUIRY_UPLOAD_DIR` and can be downloaded from **Career Applications** in `/cpadmin` by signed-in admins. Historic applications remain visible, but their résumé files require a separate migration.

Apply `migrations/003_career_experience_precision.sql` after `002_career_applications.sql` and before deploying the updated career form. It preserves up to two decimal places in years of experience.

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observer](https://observer.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
