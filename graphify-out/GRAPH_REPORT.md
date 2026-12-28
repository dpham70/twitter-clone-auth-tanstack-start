# Graph Report - twitter-clone-auth-tanstack-start  (2026-12-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1777 nodes · 2472 edges · 57 communities (37 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d11f0aa8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56

## God Nodes (most connected - your core abstractions)
1. `cn()` - 33 edges
2. `Button()` - 28 edges
3. `react` - 22 edges
4. `Tweet()` - 21 edges
5. `EditProfileModal()` - 20 edges
6. `PrismaClient` - 19 edges
7. `@tanstack/react-router` - 19 edges
8. `AccountDelegate` - 18 edges
9. `FollowDelegate` - 18 edges
10. `LikeDelegate` - 18 edges

## Surprising Connections (you probably didn't know these)
- `createPrismaClient()` --calls--> `PrismaClient`  [EXTRACTED]
  src/lib/prisma.server.ts → src/lib/generated/prisma/client.ts
- `Prisma__UserClient` --inherits--> `PrismaPromise`  [EXTRACTED]
  src/lib/generated/prisma/models/User.ts → src/lib/generated/prisma/internal/prismaNamespace.ts
- `Prisma__TweetClient` --inherits--> `PrismaPromise`  [EXTRACTED]
  src/lib/generated/prisma/models/Tweet.ts → src/lib/generated/prisma/internal/prismaNamespace.ts
- `Prisma__NotificationClient` --inherits--> `PrismaPromise`  [EXTRACTED]
  src/lib/generated/prisma/models/Notification.ts → src/lib/generated/prisma/internal/prismaNamespace.ts
- `Prisma__FollowClient` --inherits--> `PrismaPromise`  [EXTRACTED]
  src/lib/generated/prisma/models/Follow.ts → src/lib/generated/prisma/internal/prismaNamespace.ts

## Import Cycles
- None detected.

## Communities (57 total, 20 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.01
Nodes (162): AggregateUser, BoolFieldUpdateOperationsInput, DateTimeFieldUpdateOperationsInput, GetUserAggregateType, GetUserGroupByPayload, NullableStringFieldUpdateOperationsInput, StringFieldUpdateOperationsInput, User$accountsArgs (+154 more)

### Community 1 - "Community 1"
Cohesion: 0.01
Nodes (138): AggregateTweet, GetTweetAggregateType, GetTweetGroupByPayload, Tweet$likesArgs, Tweet$notificationsArgs, Tweet$parentArgs, Tweet$repliesArgs, Tweet$retweetsArgs (+130 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (124): AccountScalarFieldEnum, AnyNull, Args, At, AtLeast, AtLoose, AtStrict, BatchPayload (+116 more)

### Community 3 - "Community 3"
Cohesion: 0.02
Nodes (105): AggregateNotification, EnumNotificationTypeFieldUpdateOperationsInput, GetNotificationAggregateType, GetNotificationGroupByPayload, Notification$tweetArgs, NotificationAggregateArgs, NotificationCountAggregateInputType, NotificationCountAggregateOutputType (+97 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (89): AggregateFollow, FollowAggregateArgs, FollowCountAggregateInputType, FollowCountAggregateOutputType, FollowCountArgs, FollowCountOrderByAggregateInput, FollowCreateArgs, FollowCreateInput (+81 more)

### Community 5 - "Community 5"
Cohesion: 0.02
Nodes (89): AggregateLike, GetLikeAggregateType, GetLikeGroupByPayload, LikeAggregateArgs, LikeCountAggregateInputType, LikeCountAggregateOutputType, LikeCountArgs, LikeCountOrderByAggregateInput (+81 more)

### Community 6 - "Community 6"
Cohesion: 0.02
Nodes (89): AggregateRetweet, GetRetweetAggregateType, GetRetweetGroupByPayload, RetweetAggregateArgs, RetweetCountAggregateInputType, RetweetCountAggregateOutputType, RetweetCountArgs, RetweetCountOrderByAggregateInput (+81 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (74): AccountAggregateArgs, AccountCountAggregateInputType, AccountCountAggregateOutputType, AccountCountArgs, AccountCountOrderByAggregateInput, AccountCreateArgs, AccountCreateInput, AccountCreateManyAndReturnArgs (+66 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (73): AggregateSession, GetSessionAggregateType, GetSessionGroupByPayload, SessionAggregateArgs, SessionCountAggregateInputType, SessionCountAggregateOutputType, SessionCountArgs, SessionCountOrderByAggregateInput (+65 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (52): AggregateVerification, GetVerificationAggregateType, GetVerificationGroupByPayload, VerificationAggregateArgs, VerificationCountAggregateInputType, VerificationCountAggregateOutputType, VerificationCountArgs, VerificationCountOrderByAggregateInput (+44 more)

### Community 10 - "Community 10"
Cohesion: 0.13
Nodes (25): radix-ui, react, react-icons, AvatarBadge(), AvatarGroup(), AvatarGroupCount(), Button(), buttonVariants (+17 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (32): better-auth@^1.7.31, better-auth, TweetComposerProps, auth, generateUniqueUsername(), Session, SessionUser, Route (+24 more)

### Community 12 - "Community 12"
Cohesion: 0.09
Nodes (35): "account", account_userId_idx, "session", session_token_key, session_userId_idx, "user", user_email_key, "verification" (+27 more)

### Community 13 - "Community 13"
Cohesion: 0.13
Nodes (26): @tanstack/react-query, @tanstack/react-router, MainLayout(), ProfileContent(), ProfileContentProps, ProfileTabs(), FullPageLoading(), NotFound() (+18 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (29): Account, $Enums, Follow, Like, Notification, Retweet, Session, Tweet (+21 more)

### Community 15 - "Community 15"
Cohesion: 0.15
Nodes (19): react-hot-toast, EditProfileModal(), handleFileChange(), handleImageUpload(), EditProfileModalProps, ProfileHeader(), ProfileHeaderProps, TweetComposer() (+11 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (27): BoolFilter, BoolWithAggregatesFilter, DateTimeFilter, DateTimeNullableFilter, DateTimeNullableWithAggregatesFilter, DateTimeWithAggregatesFilter, EnumNotificationTypeFilter, EnumNotificationTypeWithAggregatesFilter (+19 more)

### Community 17 - "Community 17"
Cohesion: 0.10
Nodes (17): @prisma/adapter-neon@^7.10.1, adapter, prisma, @prisma/adapter-neon, Account, $Enums, Follow, Like (+9 more)

### Community 18 - "Community 18"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 19 - "Community 19"
Cohesion: 0.10
Nodes (21): dependencies, clsx@^2.1.1, @fontsource-variable/geist@^5.3.1, @fontsource-variable/geist-mono@^5.3.1, lucide-react@^1.95.0, radix-ui@^1.9.1, react@^19.3.1, react-dom@^19.3.1 (+13 more)

### Community 20 - "Community 20"
Cohesion: 0.20
Nodes (18): NotificationObserver(), useCurrentUser(), markAllNotificationsAsRead, followUser, updateUserProfile, createReplyTweet, createTweet, NewTweet (+10 more)

### Community 21 - "Community 21"
Cohesion: 0.17
Nodes (12): CloudinaryImage(), CloudinaryImageProps, WIDTHS, Tweet(), TweetDetail(), TweetDetailProps, handleReply(), openTweet() (+4 more)

### Community 22 - "Community 22"
Cohesion: 0.16
Nodes (15): getNotifications, getTweetReplies, getSessionUser, patchTweet(), setActive(), notificationsQuery, queryKeys, sessionQuery (+7 more)

### Community 33 - "Community 33"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 34 - "Community 34"
Cohesion: 0.21
Nodes (10): lucide-react, NotificationBadge(), ProfileTabsProps, getNavigation(), getProfileLink(), Sidebar(), Badge(), badgeVariants (+2 more)

### Community 35 - "Community 35"
Cohesion: 0.19
Nodes (12): zod@^4.6.7, zod, createNotification(), notifyTweetAuthor(), getPaginatedTweets, getTweetById, likeTweet, newTweetSchema (+4 more)

### Community 36 - "Community 36"
Cohesion: 0.15
Nodes (13): devDependencies, tailwindcss@^4, tsx@^4, @types/node@^22, @types/react@^19, @types/react-dom@^19, typescript@~6.0.2, tailwindcss (+5 more)

### Community 38 - "Community 38"
Cohesion: 0.33
Nodes (6): @tanstack/react-start, getUnreadNotificationCount, authMiddleware, getSession(), authorSelect, tweetInclude

### Community 39 - "Community 39"
Cohesion: 0.18
Nodes (6): @prisma/client@^7.10.1, @prisma/client, config, decodeBase64AsWasm(), LogOptions, PrismaClientConstructor

### Community 40 - "Community 40"
Cohesion: 0.18
Nodes (10): class-variance-authority@^0.7.1, srvx@^1.0.11, tailwind-merge@^3.7.3, name, private, type, version, class-variance-authority (+2 more)

### Community 41 - "Community 41"
Cohesion: 0.22
Nodes (10): adapter, avatarUrls, getRandomElement(), getRandomElements(), main(), prisma, sampleBios, sampleNames (+2 more)

### Community 42 - "Community 42"
Cohesion: 0.31
Nodes (9): checkFollowStatus, getUserLikes, getUserProfile, getUserReplies, getUserRetweets, getUserTweets, userIdSchema, usernameSchema (+1 more)

### Community 44 - "Community 44"
Cohesion: 0.22
Nodes (8): eslint@^9, @eslint/js@^9, eslint-plugin-react-hooks@^7, typescript-eslint@^8, eslint, @eslint/js, eslint-plugin-react-hooks, typescript-eslint

### Community 45 - "Community 45"
Cohesion: 0.22
Nodes (9): scripts, build, db:generate, db:seed, db:seedtweets, dev, lint, start (+1 more)

### Community 46 - "Community 46"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4, vite@^8, @vitejs/plugin-react@^6, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 51 - "Community 51"
Cohesion: 0.40
Nodes (4): dotenv@^17.4.2, prisma@^7.8.0, dotenv, prisma

### Community 56 - "Community 56"
Cohesion: 0.67
Nodes (3): PrismaClientBaseOptions, PrismaClientOptionsWithAccelerateUrl, PrismaClientOptionsWithAdapter

## Knowledge Gaps
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `Community 39` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 14`, `Community 16`, `Community 17`, `Community 40`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.012269938650306749 - nodes in this community are weakly interconnected._
- **Why does `SessionDelegate` connect `Community 29` to `Community 8`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.014388489208633094 - nodes in this community are weakly interconnected._
- **Why does `PrismaClient` connect `Community 23` to `Community 2`, `Community 39`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.016 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.018867924528301886 - nodes in this community are weakly interconnected._