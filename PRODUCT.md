# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary user is the developer who owns this project. They are learning TanStack Start by building a full-stack app in it and comparing it with their Next.js version of the same app.

There is no confirmed audience of public social users, portfolio reviewers, or developers reusing the code.

## Product Purpose

A working Twitter clone, ported from the Next.js App Router version in `../twitter-clone-auth` to TanStack Start. It exists to learn the stack on a realistic app: authentication, streamed and infinitely scrolling data, client caching, mutations, and image uploads.

Success means the app behaves like the product it copies, and its code shows clearly how TanStack Start handles each of those jobs.

## Positioning

The same Twitter clone, on the same database schema, built in both Next.js and TanStack Start. The two versions can be compared feature by feature.

## Operating Context

- Runs locally at http://localhost:3000. The port is fixed because `BETTER_AUTH_URL` and the Google OAuth redirect depend on it.
- Every screen except sign-in, its two-factor step, and sign-up requires a session.
- Core workflows: read the home feed; post text, with an optional image; like, retweet, and reply; open a tweet with its replies; view, follow, and edit profiles; check notifications.

## Capabilities and Constraints

**What exists**

- Sign-in with email and password or Google; usernames are unique, and one is generated if the user does not supply it.
- Optional two-factor authentication for password sign-in, set up at `/settings/security`: authenticator app, backup codes, and emailed codes when email is configured. Google sign-in skips it.
- A home feed of all tweets, newest first. It is not filtered by who the user follows, and it includes replies.
- Tweets of up to 280 characters with one optional image of up to 5 MB.
- Profiles with Posts, Replies, Likes, and Retweets tabs, and an editor for name, username, bio, avatar, and banner.
- Notifications for likes, retweets, replies, and follows, with an unread badge. They are marked as read on visit.
- Light and dark themes. The app follows the system setting unless the user picks one in the account menu.

**What does not exist**

- Search, direct messages, bookmarks, quote tweets, or real trends, and no way to edit or delete a tweet. Do not design as if these work.

**Constraints**

- The database schema is shared with `../twitter-clone-auth`. Design work must not require new tables or fields.
- The app must work on phones, from 320px wide. Navigation is a bottom bar on phones, an icon rail on tablets, and a full sidebar on desktops.

**Terminology**

- Tweet, Retweet, Reply, Like, Follow. Keep these terms rather than X's newer "post" and "repost". The UI is not fully consistent yet: the "Posts" profile tab, its "No posts yet." message, and the "Posting..." button state use the newer word.

**Undecided**

- What to do with the "What's happening" column. Its trends and post counts are hardcoded placeholders.

## Brand Commitments

- This is a faithful clone. Matching Twitter's name, terms, and familiar behavior is the point; do not rebrand it.
- The current UI uses the name "Twitter" with the 𝕏 mark.

## Evidence on Hand

- Seed scripts create sample users and tweets: `prisma/seed.ts` and `prisma/seed-tweets.ts`. The second deletes all existing users and tweets first.
- `public/favicon.ico` is the only brand asset in the repository. The metadata refers to a `logo.png` on twitter.com that is not in this project.
- There are no real users, usage numbers, testimonials, or press. Do not invent any.

## Product Principles

1. **Familiar first.** When a choice is unclear, do what a Twitter user would expect.
2. **Work within the shared schema.** Improve how existing data is presented and used before proposing new data.
3. **Small screens count.** A feature is finished only when it works on a phone as well as on a desktop.
4. **Accessible by default.** Treat WCAG 2.2 AA as part of the work, not a later pass.
5. **Keep the code instructive.** Prefer clear, idiomatic TanStack Start patterns, since learning from the code is the goal.

## Accessibility & Inclusion

The target is WCAG 2.2 AA. It has not been audited.
