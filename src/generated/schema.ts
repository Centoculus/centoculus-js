/**
 * Generated from openapi/centoculus.json by scripts/generate.mjs. Do not edit by hand.
 */

export interface paths {
    "/arrangement": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.arrangement.show"];
        /**
         * The new order: any of "groups" (ids), "servers" and "monitors"
         *     (rows of id and group_id), each complete in its new order
         */
        put: operations["v1.arrangement.update"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/arrangement/own": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** "Use my own order": an own view, starting as a copy of the account's standard */
        post: operations["v1.arrangement.own"];
        /** "Reset to the account's standard": the own view is dropped */
        delete: operations["v1.arrangement.reset"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/check-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Catalogue of monitor types (texts, icon, form, plan conditions) in the
         *     order of the choice, the locations, plus the limits that apply to the
         *     workspace (customer package within the tenant's plan, or the tenant).
         *     Unavailable types are "coming soon". Types switched off in the admin
         *     are left out unless "all" is asked for (forms of existing monitors)
         */
        get: operations["v1.check-types"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/choices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * What the screens offer to choose from (intervals, delays, modes,
         *     durations, roles …) and the words and tones of the statuses, in the
         *     user's language: the web reads them here, the phone app with its
         *     bootstrap ("choices"). Values only ever get added
         */
        get: operations["v1.choices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Monitor counts by status and open incidents for the user's scope */
        get: operations["v1.dashboard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deployments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List deploy markers
         * @description Newest first. Filters: "monitor_id" / "server_id" (UUID; with
         *     "with_general=1" also the customer's deploys without a monitor or
         *     server), "service", "environment", "from" / "to" (dates), "customer_id".
         */
        get: operations["v1.deployments.index"];
        put?: never;
        /**
         * Report a deploy
         * @description Only "version" is required. Tie it to a monitor or server with
         *     "monitor_id" / "server_id"; without either it concerns every monitor
         *     and server of the customer.
         */
        post: operations["v1.deployments.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deployments/{deployment}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Show a deploy marker */
        get: operations["v1.deployments.show"];
        put?: never;
        post?: never;
        /** Delete a deploy marker */
        delete: operations["v1.deployments.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["v1.groups.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/groups/{group}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["v1.groups.destroy"];
        options?: never;
        head?: never;
        patch: operations["v1.groups.update"];
        trace?: never;
    };
    "/incidents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Incidents visible to the user, newest first. Filters: "monitor_id" or
         *     "server_id" (UUID), "subject" (monitor/server), "status" (open/closed),
         *     "open=1" (with "outage=1|0": only outages or only warnings), "from"/"to" (dates), "customer_id"
         */
        get: operations["v1.incidents.index"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/incidents/{incident}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Incident with its timeline: when which location went down or recovered */
        get: operations["v1.incidents.show"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/interventions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.interventions.index"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/locations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Active check locations, in the order to show them */
        get: operations["v1.locations.index"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * The signed-in user with tenant branding, accessible workspaces
         *     (customers) and permissions for the web interface
         */
        get: operations["v1.me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List monitors visible to the user
         * @description With "lean=1" only what a row of the lists shows about its state
         *     (name, address, status, group and place): the answer of the large
         *     lists, up to 500 per page. Its figures come from GET /monitors/stats
         *     in batches, the details from GET /monitors/{id}.
         */
        get: operations["v1.monitors.index"];
        put?: never;
        /**
         * Create a monitor. It is provisioned in the background
         *     ("provisioning.state" becomes "synced")
         */
        post: operations["v1.monitors.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.monitors.show"];
        put: operations["v1.monitors.update"];
        post?: never;
        /** Delete a monitor (removed from the engine in the background) */
        delete: operations["v1.monitors.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/auto-intervention": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["v1.monitors.auto-intervention"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/auto-intervention/servers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Servers to choose from (one per machine); those that fit the address of this monitor or server first */
        get: operations["v1.monitors.auto-intervention.servers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/daily-uptime": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Uptime per day for the last 30 (max. 90) days */
        get: operations["v1.monitors.daily-uptime"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/findings/{finding}/ignore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["v1.monitors.findings.ignore"];
        delete: operations["v1.monitors.findings.restore"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/mails": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.monitors.mails"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Pause checks, optionally for a set time ("duration": 1h, 2h, 4h, 24h
         *     or manual; monitoring resumes by itself afterwards, #124). An open
         *     incident is closed; who was told about it gets a short "paused"
         *     notice instead of a recovery
         */
        post: operations["v1.monitors.pause"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/response-times": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Response time and availability per location (range: 24h, 7d, 30d) */
        get: operations["v1.monitors.response-times"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["v1.monitors.resume"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/monitors/{monitor}/uptime": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Uptime in percent for the last 24 hours, 7 days and 30 days */
        get: operations["v1.monitors.uptime"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channel-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Channel types with the form each needs (ChannelTypes): whether they
         *     can be used, whether they cost extra, their fields and help, and
         *     the events each can be told about (the list of the editor, in its
         *     order, with the heading each stands under and whether it is about
         *     monitors, servers or both). Alarm SMS and calls are listed only once
         *     they are set up
         */
        get: operations["v1.notification-channel-types"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.notification-channels.index"];
        put?: never;
        /**
         * Create a channel. For webhooks the response contains the signing
         *     secret once
         */
        post: operations["v1.notification-channels.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels/{notificationChannel}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.notification-channels.show"];
        put: operations["v1.notification-channels.update"];
        post?: never;
        delete: operations["v1.notification-channels.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels/{notificationChannel}/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Send the confirmation link of an e-mail channel again */
        post: operations["v1.notification-channels.confirmation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels/{notificationChannel}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send a test to the channel now and say how it went (ChannelTester):
         *     a webhook gets the chosen event (default: the first it takes) as it
         *     would arrive for real, marked "test": true. An unconfirmed e-mail
         *     address gets the confirmation link again instead
         */
        post: operations["v1.notification-channels.test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels/telegram-link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["v1.notification-channels.telegram-link"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notification-channels/telegram-link/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The chat once the customer tapped Start in Telegram (null until then) */
        get: operations["v1.notification-channels.telegram-link.show"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/server-enrollments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The links that still work, newest first, with the choices for a new one */
        get: operations["v1.server-enrollments.index"];
        put?: never;
        /** New link. The response carries the install command */
        post: operations["v1.server-enrollments.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/server-enrollments/{serverEnrollment}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * The install command of a link again, for those who may manage the
         *     customer's servers and only while the link works: an expired or
         *     revoked link, or one made before tokens were kept, shows nothing
         */
        get: operations["v1.server-enrollments.show"];
        put?: never;
        post?: never;
        /** Revoke: the command stops registering machines at once; servers already added stay */
        delete: operations["v1.server-enrollments.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Servers visible to the user
         * @description With "lean=1" only what a row of the lists says about the server's
         *     state (name, host name, status, open incidents, group and place), up
         *     to 500 per page; its meters come from GET /servers/stats in batches.
         *     "slim=1" (earlier web and app) carries the meters in the row.
         */
        get: operations["v1.servers.index"];
        put?: never;
        /** Add a server. The response carries the one-time install command */
        post: operations["v1.servers.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.servers.show"];
        /** Rename, choose monitored services and set thresholds */
        put: operations["v1.servers.update"];
        post?: never;
        delete: operations["v1.servers.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/auto-intervention": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["v1.servers.auto-intervention"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/auto-intervention/servers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.servers.auto-intervention.servers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/install-agent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Install the agent over an access of this server (root, sudo with full
         *     rights or the responder in full mode): the ops runner runs the same
         *     install script, which detects the system itself
         */
        post: operations["v1.servers.install-agent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/install-token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** New one-time install command; with "rotate_key" also a new PSK */
        post: operations["v1.servers.install-token"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Chart series from the hourly rollups: metric => context => [[unix, avg, min, max], ...].
         *     24h/7d hourly points, 30d daily points (cached 60 s)
         */
        get: operations["v1.servers.metrics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Stop monitoring temporarily (engine host disabled, no alerts),
         *     optionally for a set time ("duration": 1h, 2h, 4h, 24h or manual;
         *     it resumes by itself afterwards, #124)
         */
        post: operations["v1.servers.pause"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/servers/{server}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["v1.servers.resume"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.status-pages.index"];
        put?: never;
        /**
         * Create a status page. "monitors" is an ordered list of
         *     {id: monitor UUID, display_name?}
         */
        post: operations["v1.status-pages.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.status-pages.show"];
        put: operations["v1.status-pages.update"];
        post?: never;
        delete: operations["v1.status-pages.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}/notices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a maintenance or info notice to a status page */
        post: operations["v1.status-pages.notices.store"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}/notices/{notice}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["v1.status-pages.notices.update"];
        post?: never;
        delete: operations["v1.status-pages.notices.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}/subscribers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["v1.status-pages.subscribers.index"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}/subscribers/{subscriber}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["v1.status-pages.subscribers.destroy"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/status-pages/{statusPage}/subscribers/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** A short-lived signed link to the CSV (web and phone app open it in the browser) */
        post: operations["v1.status-pages.subscribers.export"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** ArrangementResource */
        ArrangementResource: {
            groups: string;
        } & {
            [key: string]: unknown;
        };
        /**
         * BillingMode
         * @description | |
         *     |---|
         *     | `subscription` <br/> Direct customer paying a Stripe subscription. |
         *     | `prepaid` <br/> White-label reseller paying from a prepaid balance. |
         * @enum {string}
         */
        BillingMode: "subscription" | "prepaid";
        /** DeploymentResource */
        DeploymentResource: {
            commit: string | null;
            created_at: string | null;
            customer_id: number;
            /** @description When it went live (ISO 8601). */
            deployed_at: string;
            description: string | null;
            /** @description e.g. "production". */
            environment: string | null;
            /** @description UUID of the deploy marker. */
            id: string;
            /** @description UUID of the monitor it belongs to. */
            monitor_id: string | null;
            /** @description UUID of the server it belongs to. */
            server_id: string | null;
            /** @description Deployed service or application. */
            service: string | null;
            /** @description Link to the release or pipeline run. */
            url: string | null;
            /** @description Version that went live. */
            version: string;
        };
        /** IncidentResource */
        IncidentResource: {
            /**
             * @description A change our own installation or fix caused says so instead.
             *     Monitors: what to do about a warning (slow answer); null where the cause says enough.
             */
            advice: string | null;
            /** @description Location codes that saw the problem. */
            affected_locations: string[];
            alert_label: string | null;
            alert_link: string | null;
            alert_more: string;
            /** @description Number in the alert lexicon (help page → "Alerts explained"). */
            alert_number: number | null;
            cause: string | null;
            duration_seconds: number | null;
            /** @description The reason changed while it was open (keyword missing, then no answer): each with its time. */
            failure_changes?: {
                at: string;
                cause: string;
                text: string | null;
            }[];
            /** @description Why the monitor failed, as kept with the incident (#77); a slow answer while it lasts. */
            failure_reason?: string | null;
            /** @description The fix that worked on it, for the course "detected → quick fix started → fixed". */
            fix?: {
                completed_at: string;
                covers: string;
                id: string;
                kind: string;
                minutes: string;
                outcome: string;
                public_number: string;
                /** @description The report for the customer and what it took (detail page). */
                result: string;
                started_at: string;
                status: string;
            } | null;
            id: number;
            /** @description "ipv4" or "ipv6" when the incident is about one address family (#114), else null. */
            ip_family: string | null;
            monitor_id?: string | null;
            /** @description Name of the monitor or, for a server incident, of the server. */
            monitor_name?: string | null;
            /** @description Muted by the customer (#124): since when, until when (null: until it is resolved) and by whom; null when it is not. */
            muted: {
                /** Format: date-time */
                at: string | null;
                by: string | null;
                /** Format: date-time */
                until: string | null;
            } | null;
            /**
             * @description A changed file (password, users, sudo, SSH) or kernel is a notice, not a fault: "Notice #213".
             *     So is a warning stage kept quiet (a short load peak on a small server, #107): shown, never told.
             */
            notice: boolean;
            /** @description Something really was down; false for a warning (high load, disk filling up, certificate …): "lasted", not "outage" (#108). */
            outage: boolean;
            problem: string | null;
            /** Format: date-time */
            resolved_at: string | null;
            server_id?: string | null;
            severity: string;
            /** Format: date-time */
            started_at: string;
            /** @enum {string} */
            subject_type: "server" | "monitor";
            /**
             * @description Servers: the sentence of the alert ("… is running out of memory and swap") and what to do.
             *     Every changed file is an entry of its own here, also when one message told several.
             */
            summary?: string;
            /** @description The website runs but turns our check away: a warning with its own hint, not an outage (#79). */
            turned_away: boolean;
        };
        /**
         * InterventionKind
         * @description | |
         *     |---|
         *     | `quick` <br/> Quick fix ("Schnelleingriff", internally AI-assisted) with an offer for the expert intervention, flat price, credited when the offer is taken. |
         *     | `human` <br/> Deep fix: handled automatically like the quick fix, billed by the minute of working time. The value keeps its old name. |
         * @enum {string}
         */
        InterventionKind: "quick" | "human";
        /**
         * InterventionStatus
         * @description | |
         *     |---|
         *     | `awaiting_payment` <br/> Private customers pay in advance (Stripe Managed Payments); the request reaches us once paid. |
         *     | `requested` <br/>  |
         *     | `in_progress` <br/>  |
         *     | `done` <br/>  |
         *     | `cancelled` <br/>  |
         * @enum {string}
         */
        InterventionStatus: "awaiting_payment" | "requested" | "in_progress" | "done" | "cancelled";
        /**
         * MonitorResource
         * @description A monitor. Lists with lean=1 return only id, name, type, target, status and the pause fields.
         */
        MonitorResource: {
            confirm_checks?: number | null;
            confirm_locations?: number | null;
            customer_id?: number;
            failure_reason?: string | null;
            group_id?: number | null;
            /** Format: uuid */
            id: string;
            interval_seconds?: number | null;
            is_paused: boolean;
            /** Format: date-time */
            last_checked_at?: string | null;
            location_codes?: string[] | null;
            name: string;
            /** @description Type-specific options (GET /check-types lists them). */
            options?: {
                [key: string]: unknown;
            } | null;
            paused_by_plan?: boolean;
            /** Format: date-time */
            paused_until?: string | null;
            primary_location?: string | null;
            /** @enum {string} */
            status: "pending" | "up" | "degraded" | "down" | "paused";
            /** @description Address, host or, for heartbeats, the URL to call. */
            target?: string | null;
            /** @enum {string} */
            type: "http" | "ping" | "tcp" | "dns" | "ssl" | "heartbeat" | "maildns" | "mailflow" | "ssh" | "ftp" | "smtp" | "imap" | "pop3" | "ntp" | "blacklist" | "service_status";
            type_name?: string;
        } & {
            [key: string]: unknown;
        };
        /**
         * MonitorStatus
         * @enum {string}
         */
        MonitorStatus: "pending" | "up" | "degraded" | "down" | "paused";
        /**
         * NotificationChannelRequest
         * @description Create (POST) or update (PATCH) a notification channel.
         */
        NotificationChannelRequest: {
            config: {
                app_token?: string;
                chat_id?: string;
                /** Format: email */
                email?: string;
                /** @description Alarm SMS and calls: the number in international form (+49 …), confirmed by calling us afterwards. */
                number?: string | null;
                /**
                 * @description A recipient may also get an SMS or a call ("phone") at a number confirmed by calling us.
                 * @enum {string|null}
                 */
                phone?: "sms" | "voice" | null;
                url?: string;
                /** @description Pushover: the user (or group) key and the token of the customer's own application, 30 letters and digits each. */
                user_key?: string;
            };
            /** @description Partner and admin accounts only: the customer it belongs to. Leave out with a customer's own account. */
            customer_id?: number;
            escalation_delay_minutes?: number;
            /** @description The events the channel is told about; null or all of them = every event (also later ones). */
            events?: components["schemas"]["NotificationEvent"][] | null;
            is_active?: boolean;
            /** @description A person without a login who gets the alerts after agreeing by link (#145): e-mail channels only, set on creation. */
            is_recipient?: boolean;
            monitor_ids?: string[];
            name: string;
            /** @description Former switch of older app versions: the event "recovered". */
            notify_recovery?: boolean;
            /** @description Duty times (#145): alerts outside wait until the next duty begins, like quiet hours. */
            on_call?: {
                days: number[];
                end: string;
                start: string;
                timezone: string;
            };
            quiet_hours?: {
                end: string;
                start: string;
                timezone: string;
            };
            /** @description With the monitors: the servers the channel is limited to (none of both = all). */
            server_ids?: string[];
            type: components["schemas"]["NotificationChannelType"];
        };
        /** NotificationChannelResource */
        NotificationChannelResource: {
            all_events: boolean;
            /** @description Always an object: an empty PHP array would be a JSON list and break the phone app. */
            config: string;
            /** @description E-mail: alerts go out only after the address was confirmed by link. */
            confirmed: boolean;
            /** Format: date-time */
            created_at: string | null;
            customer_id: number;
            /** @description Push: whose devices it reaches and how many there are. */
            devices: {
                apps: number;
                browsers: number;
                user: string | null;
            } | null;
            escalation_delay_minutes: number;
            events: string[];
            id: number;
            is_active: boolean;
            monitor_ids?: string[];
            /** @description Switched off for exactly these (on the page of the monitor or server). */
            muted_monitor_ids?: unknown[];
            muted_server_ids?: unknown[];
            name: string;
            /** @description Older app versions read this instead of "events". */
            notify_recovery: boolean;
            /** @description Duty times: outside them alerts wait for the next duty (#145). */
            on_call: unknown[] | null;
            /** @description SMS and calls: whether the number is confirmed, else the code and the number to call (#phone check). */
            phone: {
                check_number: string;
                code: string | null;
                expires_at: string | null;
                number: string;
                opted_out: string;
                verified: boolean;
            } | null;
            quiet_hours: unknown[] | null;
            /** @description A person without a login (#145): invited, confirmed or unsubscribed; who added him and when. */
            recipient: {
                /** @description The invitation can be sent again (not confirmed, the last one not just sent). */
                can_resend: boolean;
                /** Format: date-time */
                confirmed_at: string | null;
                /** Format: date-time */
                invited_at: string | null;
                invited_by: string | null;
                status: string | null;
                /** Format: date-time */
                unsubscribed_at: string | null;
            } | null;
            server_ids?: unknown[];
            type: components["schemas"]["NotificationChannelType"];
            /** Format: date-time */
            updated_at: string | null;
        };
        /**
         * NotificationChannelType
         * @enum {string}
         */
        NotificationChannelType: "email" | "telegram" | "webhook" | "push" | "slack" | "teams" | "discord" | "google_chat" | "mattermost" | "pushover" | "sms" | "voice";
        /**
         * NotificationEvent
         * @description What a notification channel can be told about. This is the one list of events: the editor (web and app), the filter at sending and the webhook documentation read it. A new event is a new case here plus its texts ("channels.events.<value>" in the interface dictionaries). The value is also what a webhook finds in the field "event".
         *     | |
         *     |---|
         *     | `down` <br/>  |
         *     | `escalated` <br/>  |
         *     | `recovered` <br/>  |
         *     | `paused` <br/>  |
         *     | `server_down` <br/> Problems of a server, one per cause of a server incident (ServerEventProcessor, SystemChanges): its start, told as "down" with that cause. Its end and a pause during it are "recovered" and "paused" as for monitors. |
         *     | `server_service` <br/>  |
         *     | `server_disk` <br/>  |
         *     | `server_disk_inodes` <br/>  |
         *     | `server_disk_readonly` <br/>  |
         *     | `server_cpu` <br/>  |
         *     | `server_load` <br/>  |
         *     | `server_memory` <br/>  |
         *     | `server_swap` <br/>  |
         *     | `server_reboot` <br/>  |
         *     | `server_clock` <br/>  |
         *     | `server_files` <br/> A watched file changed (users, passwords, sudo, SSH configuration), also several in one notice. |
         *     | `server_system` <br/> The kernel or operating system changed. |
         *     | `fix_started` <br/>  |
         *     | `fix_question` <br/>  |
         *     | `fix_progress` <br/>  |
         *     | `fix_done` <br/>  |
         *     | `fix_closed` <br/>  |
         *     | `slow` <br/> A website answers slowly (incident cause "slow", a warning): its start and its end, chosen apart from outages. It arrives as "down" and "recovered" with that cause; when it becomes an outage, "escalated". |
         *     | `pagespeed` <br/>  |
         * @enum {string}
         */
        NotificationEvent: "down" | "escalated" | "recovered" | "paused" | "server_down" | "server_service" | "server_disk" | "server_disk_inodes" | "server_disk_readonly" | "server_cpu" | "server_load" | "server_memory" | "server_swap" | "server_reboot" | "server_clock" | "server_files" | "server_system" | "fix_started" | "fix_question" | "fix_progress" | "fix_done" | "fix_closed" | "slow" | "pagespeed";
        /** ReceivedMailResource */
        ReceivedMailResource: {
            id: number;
            /** Format: date-time */
            received_at: string;
            report: unknown[] | null;
            sender: string | null;
            size: number;
            subject: string | null;
        };
        /** ServerEnrollmentResource */
        ServerEnrollmentResource: {
            /** @description Whether "Show command" works: still valid and made since tokens are kept. */
            can_show: boolean;
            /** Format: date-time */
            created_at: string | null;
            customer_id: number;
            /** Format: date-time */
            expires_at: string | null;
            id: string;
            install_command?: string;
            install_command_freebsd?: string;
            /** Format: date-time */
            last_used_at: string | null;
            /** @description Servers that registered through this link and still exist. */
            servers_count: number;
            validity: string;
        };
        /**
         * ServerResource
         * @description A server watched by the Centoculus agent.
         */
        ServerResource: {
            /** Format: date-time */
            created_at?: string | null;
            customer_id?: number;
            group_id?: number | null;
            /** Format: uuid */
            id: string;
            is_paused: boolean;
            /** Format: date-time */
            last_seen_at?: string | null;
            name: string;
            open_incidents?: number | null;
            /** Format: date-time */
            paused_until?: string | null;
            /** @description pending, online, offline, paused … */
            status: string;
        } & {
            [key: string]: unknown;
        };
        /** StatusPageNotice */
        StatusPageNotice: {
            body: string | null;
            /** Format: date-time */
            created_at: string | null;
            /** Format: date-time */
            ends_at: string | null;
            id: number;
            kind: string;
            /** Format: date-time */
            starts_at: string;
            status_page_id: number;
            title: string;
            /** Format: date-time */
            updated_at: string | null;
        };
        /**
         * StatusPageNoticeRequest
         * @description A notice on a status page: planned maintenance, information or an
         *     incident report, shown from "starts_at" until "ends_at".
         */
        StatusPageNoticeRequest: {
            body?: string | null;
            /** Format: date-time */
            ends_at?: string | null;
            /** @enum {string} */
            kind: "maintenance" | "info" | "incident";
            /** Format: date-time */
            starts_at: string;
            title: string;
        };
        /**
         * StatusPageRequest
         * @description Create (POST) or update (PATCH) a status page.
         */
        StatusPageRequest: {
            custom_domain?: string | null;
            /** @description Partner and admin accounts only: the customer it belongs to. Leave out with a customer's own account. */
            customer_id?: number;
            /** @description Free text with links (#148): only the column sets a limit. */
            description?: string | null;
            indexing?: boolean;
            is_public?: boolean;
            /** Format: uri */
            logo_url?: string | null;
            monitors?: {
                display_name?: string | null;
                group?: string | null;
                /** Format: uuid */
                id: string;
            }[];
            /** @description A new password sets it, null removes it; left out keeps it (#145). */
            password?: string | null;
            paused_by_plan?: boolean;
            /** @description "Monitoring by …" in the footer; hiding it needs the plan feature status_white_label. */
            show_branding?: boolean;
            slug: string;
            subscriptions?: boolean;
            title: string;
        };
        /** StatusPageResource */
        StatusPageResource: {
            /** @description How long a visitor keeps access after the password (/admin may change the hours), in whole days for the hint. */
            access_days: unknown;
            /** @description Taken offline as spam: only an admin puts it back. */
            blocked: boolean;
            /** @description False on a white-label partner's pages: they never name us, the switch does not apply. */
            branding_applies: boolean;
            confirmed_subscriber_count: number;
            /** Format: date-time */
            created_at: string | null;
            custom_domain: string | null;
            customer_id: number;
            description: string | null;
            domains: {
                custom: null | {
                    expires_at: string | null;
                    message: null;
                    proof: {
                        name: string;
                        value: string;
                    } | null;
                    /** @constant */
                    status: "unverified";
                } | string;
                /** @description An own domain given up: confirmed for another page first (taken) or not confirmed in time (expired). */
                custom_lost: {
                    domain: string | null;
                    reason: string | null;
                } | null;
                subdomain: string | {
                    message: null;
                    /** @constant */
                    status: "off";
                };
            };
            /** @description Visitors need a password (#145); the hash itself never leaves the server. */
            has_password: boolean;
            id: number;
            /** @description Search engines may list the page (the owner's switch; it counts only where the plan includes "status_search"). */
            indexing: boolean;
            is_public: boolean;
            logo_url: string | null;
            monitors?: {
                display_name: string;
                group: string;
                id: string;
                name: string;
            }[];
            notices?: {
                body: string | null;
                /** Format: date-time */
                ends_at: string | null;
                id: number;
                kind: string;
                /** Format: date-time */
                starts_at: string;
                title: string;
            }[];
            paused_by_plan: boolean;
            /** @description "Monitoring by …" in the footer (the owner's switch; hiding it counts only where the plan includes "status_white_label"). */
            show_branding: boolean;
            slug: string;
            subscriber_count: number;
            /** @description Visitors may subscribe by e-mail (the owner's switch; it counts only where the plan includes "status_subscribers"). */
            subscriptions: boolean;
            title: string;
            /** Format: date-time */
            updated_at: string | null;
            urls: {
                custom: string | null;
                path: string;
                /** @description Reseller customers only see addresses under the reseller's domain. */
                subdomain: string | null;
            };
        };
        /**
         * StoreDeploymentRequest
         * @description A deploy marker reported by a pipeline: the version is required, the
         *     rest optional. "monitor_id" / "server_id" tie it to one monitor or
         *     server (their customer is the deploy's customer); without either it
         *     concerns every monitor and server of the customer.
         */
        StoreDeploymentRequest: {
            /** @description Commit hash (short or full). */
            commit?: string | null;
            /** @description Customer of the deploy; only for partner and admin accounts when neither monitor_id nor server_id is given. */
            customer_id?: number | null;
            /**
             * Format: date-time
             * @description When the deploy went live (ISO 8601); defaults to now.
             */
            deployed_at?: string | null;
            /** @description Free text shown with the marker. */
            description?: string | null;
            /** @description Environment, e.g. "production" or "staging". */
            environment?: string | null;
            /**
             * Format: uuid
             * @description Monitor (UUID) the deploy belongs to.
             */
            monitor_id?: string | null;
            /**
             * Format: uuid
             * @description Server (UUID) the deploy belongs to.
             */
            server_id?: string | null;
            /** @description Name of the deployed service or application (free text). */
            service?: string | null;
            /**
             * Format: uri
             * @description Link to the release, pipeline run or changelog.
             */
            url?: string | null;
            /** @description Version that went live, e.g. a tag or build number. */
            version: string;
        };
        /** StoreMonitorRequest */
        StoreMonitorRequest: {
            confirm_checks?: number;
            confirm_locations?: number;
            /** @description Partner and admin accounts only: the customer the monitor belongs to. */
            customer_id?: number;
            group_id?: number | null;
            /** @description Seconds between checks; the plan sets the minimum. */
            interval_seconds?: number;
            /** @description Location codes (GET /locations). */
            locations?: string[] | null;
            name: string;
            /** @description Type-specific options (GET /check-types). */
            options?: {
                [key: string]: unknown;
            } | null;
            primary_location?: string | null;
            /** @description URL, host name or address, depending on the type. */
            target?: string;
            /**
             * @description Only when creating.
             * @enum {string}
             */
            type: "http" | "ping" | "tcp" | "dns" | "ssl" | "heartbeat" | "maildns" | "mailflow" | "ssh" | "ftp" | "smtp" | "imap" | "pop3" | "ntp" | "blacklist" | "service_status";
        } & {
            [key: string]: unknown;
        };
        /**
         * UserRole
         * @enum {string}
         */
        UserRole: "platform_admin" | "tenant_admin" | "customer_admin" | "customer_user";
    };
    responses: {
        /** @description Unauthenticated */
        AuthenticationException: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Error overview. */
                    message: string;
                };
            };
        };
        /** @description Authorization error */
        AuthorizationException: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Error overview. */
                    message: string;
                };
            };
        };
        /** @description Not found */
        ModelNotFoundException: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Error overview. */
                    message: string;
                };
            };
        };
        /** @description Validation error */
        PlanLimitReached: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description A detailed description of each field that failed validation. */
                    errors: {
                        [key: string]: string[];
                    };
                    /** @description Errors overview. */
                    message: string;
                };
            };
        };
        /** @description Validation error */
        ValidationException: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description A detailed description of each field that failed validation. */
                    errors: {
                        [key: string]: string[];
                    };
                    /** @description Errors overview. */
                    message: string;
                };
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    "v1.arrangement.show": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.arrangement.update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    groups?: number[];
                    monitors?: {
                        group_id?: number | null;
                        id: string;
                    }[];
                    servers?: {
                        group_id?: number | null;
                        id: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.arrangement.own": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
        };
    };
    "v1.arrangement.reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.check-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Which monitors need which capability of a location (SMTP, browser). */
                            capability_rules: [
                                {
                                    /** @constant */
                                    capability: "smtp";
                                    /** @constant */
                                    field: "port";
                                    selectable: boolean;
                                    types: unknown[];
                                    values: unknown[];
                                },
                                {
                                    /** @constant */
                                    capability: "browser";
                                    field: null;
                                    selectable: boolean;
                                    types: unknown[];
                                    values: string[];
                                }
                            ];
                            limits: {
                                confirmation_configurable: string;
                                /** @description Only counted when the plan limits keyword checks. */
                                keyword_checks: {
                                    max: number | null;
                                    used: string;
                                } | null;
                                /** @constant */
                                max_interval_seconds: 3600;
                                max_locations: number | null;
                                min_interval_seconds: string;
                                platform_min_interval_seconds: number;
                                server_units: {
                                    base: unknown;
                                    max: number | null;
                                    min: number;
                                    per: unknown;
                                };
                                /** @description Only counted when the plan limits SSL checks. */
                                ssl_checks: {
                                    max: number | null;
                                    used: string;
                                } | null;
                                ssl_interval_seconds: number | null;
                                upgrade_url: string | null | "/app/billing";
                                usage: string | null;
                            };
                            locations: {
                                capabilities: string;
                                code: string;
                                country: string;
                                flag: string;
                                name: string;
                            }[];
                            plan: {
                                plan: {
                                    extra_agents: number;
                                    key: string;
                                    monitor_packs: number;
                                    name: string;
                                };
                                upgrade: string;
                                upgrade_options: string;
                                values: {
                                    [key: string]: boolean | number | null;
                                };
                            } | null;
                            types: {
                                available: boolean;
                                beta: boolean;
                                default_interval: number | null;
                                defaults: unknown[] | null | string;
                                /** @description Plan feature the type needs ("included" says whether the workspace has it). */
                                feature: string;
                                fields: unknown[];
                                fixed_location: string | null;
                                hint: string | null;
                                hint_key: string;
                                icon: string | null;
                                included: string;
                                /** @description The customer chooses interval, confirmation and locations. */
                                locations: string;
                                name: string;
                                name_key: string;
                                traits: string[];
                                type: string;
                                visible: boolean;
                            }[];
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.choices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            access_scopes: unknown[];
                            access_validities: unknown[];
                            account_sections: unknown[];
                            auto_delay_default: number;
                            auto_delays: unknown[];
                            /** @description Off first ('' = no automatic fix), then the modes. */
                            auto_modes: [
                                {
                                    /** @constant */
                                    key: "servers.auto.modes.off";
                                    label: string;
                                    value: string;
                                },
                                unknown[]
                            ];
                            check_intervals: unknown[];
                            confirm_checks: unknown[];
                            confirm_locations: unknown[];
                            escalation_delays: unknown[];
                            fix_kinds: unknown[];
                            /** @description When the updates and the restart of the server run, chosen when ordering an offer with a restart. */
                            fix_restart_modes: unknown[];
                            help: unknown[];
                            links: {
                                account: {
                                    item: null;
                                    /** @constant */
                                    list: "/account-settings";
                                };
                                billing: {
                                    item: null;
                                    /** @constant */
                                    list: "/billing";
                                };
                                groups: {
                                    item: null;
                                    /** @constant */
                                    list: "/home";
                                };
                                help: {
                                    item: null;
                                    /** @constant */
                                    list: "/help";
                                };
                                incidents: {
                                    /** @constant */
                                    item: "/incident/{id}";
                                    /** @constant */
                                    list: "/incidents";
                                };
                                interventions: {
                                    /** @constant */
                                    item: "/fix/{id}";
                                    /** @constant */
                                    list: "/home";
                                };
                                monitors: {
                                    /** @constant */
                                    item: "/monitor/{id}";
                                    /** @constant */
                                    list: "/home";
                                };
                                notifications: {
                                    item: null;
                                    /** @constant */
                                    list: "/notifications";
                                };
                                plans: {
                                    item: null;
                                    /** @constant */
                                    list: "/store";
                                };
                                servers: {
                                    /** @constant */
                                    item: "/server?id={id}";
                                    /** @constant */
                                    list: "/home";
                                };
                                settings: {
                                    item: null;
                                    /** @constant */
                                    list: "/company";
                                };
                                "status-pages": {
                                    item: null;
                                    /** @constant */
                                    list: "/status-pages";
                                };
                                subscription: {
                                    item: null;
                                    /** @constant */
                                    list: "/billing";
                                };
                                team: {
                                    item: null;
                                    /** @constant */
                                    list: "/team";
                                };
                                tickets: {
                                    item: null;
                                    /** @constant */
                                    list: "/help";
                                };
                            };
                            menu: unknown[];
                            mute_durations: unknown[];
                            notice_kinds: unknown[];
                            pause_durations: unknown[];
                            /** @constant */
                            recommended_services: "^(nginx|apache2|httpd|lighttpd|caddy|haproxy|varnish|php[\\d.]*-fpm|php-fpm|mysql|mysqld|mariadb|postgresql(@.*)?|redis(-server)?|memcached|mongod|elasticsearch|opensearch|rabbitmq-server|postfix(@.*)?|exim4|dovecot|rspamd|opendkim|spamassassin|clamav-daemon|named|bind9|pdns|pure-ftpd|proftpd|vsftpd|docker|containerd|supervisor|pm2-.*|gitlab-runsvdir|jenkins|tomcat\\d*)\\.service$";
                            responder_modes: unknown[];
                            review: {
                                /** @constant */
                                interval_days: 120;
                                /** @constant */
                                resolved_days: 2;
                                /** @constant */
                                usage_days: 7;
                            };
                            roles: unknown[];
                            server_charts: unknown[];
                            server_ranges: unknown[];
                            server_thresholds: unknown[];
                            statuses: unknown[];
                            store_subscriptions: {
                                /** @constant */
                                android: "https://play.google.com/store/account/subscriptions";
                                /** @constant */
                                ios: "https://apps.apple.com/account/subscriptions";
                            };
                            timezones: string;
                            token_areas: unknown[];
                            token_levels: [
                                {
                                    /** @constant */
                                    key: "settings.scopeNone";
                                    label: string;
                                    /** @constant */
                                    value: "none";
                                },
                                {
                                    /** @constant */
                                    key: "settings.scopeRead";
                                    label: string;
                                    /** @constant */
                                    value: "read";
                                },
                                {
                                    /** @constant */
                                    key: "settings.scopeWrite";
                                    label: string;
                                    /** @constant */
                                    value: "write";
                                }
                            ];
                            webhook_fields: unknown[];
                            /** @description Monday to Friday (ISO numbers), short names in the language; Saturday and Sunday follow "weekend". */
                            weekdays: unknown[];
                            weekend_modes: unknown[];
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.dashboard": {
        parameters: {
            query?: {
                customer_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Start page (#105): up to how many servers and monitors stand open, rows of the lists on top (/admin). */
                            layout: string;
                            /** @description Our monitoring itself is disturbed (#45): web and app show a calm note, values follow. */
                            monitoring: {
                                disturbed: boolean;
                                since: string | null;
                            };
                            monitors: number[];
                            monitors_total: number;
                            open_incidents: number;
                            server_services: {
                                [key: string]: string;
                            };
                            server_units: {
                                [key: string]: string;
                            };
                            servers: {
                                [key: string]: string;
                            };
                            /**
                             * @description The two tiles of the start page: online monitors and servers, each by state, the servers with
                             *     their services and the monitors these count as; below them what the plan has left.
                             */
                            tiles: {
                                servers: {
                                    services: number;
                                    states: {
                                        [key: string]: string;
                                    };
                                    total: number;
                                    units: number;
                                };
                                usage: {
                                    max: string;
                                    units: string;
                                } | null;
                                web: {
                                    states: number[];
                                    total: number;
                                };
                            };
                            /**
                             * @description The free trial of a paid plan: whether its offer opens now, its plans and length (web = app).
                             *     The web sends its customer with every request: an own one (same account) still gets the offer, staff looking at someone else does not.
                             */
                            trial: string;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.deployments.index": {
        parameters: {
            query?: {
                customer_id?: number;
                environment?: string;
                from?: string;
                monitor_id?: string;
                per_page?: number;
                server_id?: string;
                service?: string;
                to?: string;
                /** @description Together with monitor_id or server_id: also the deploys of the customer without a monitor or server. */
                with_general?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `DeploymentResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DeploymentResource"][];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.deployments.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDeploymentRequest"];
            };
        };
        responses: {
            /** @description `DeploymentResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DeploymentResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.deployments.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The deployment UUID */
                deployment: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `DeploymentResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DeploymentResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.deployments.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The deployment UUID */
                deployment: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.groups.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    monitors?: string[];
                    name: string;
                    servers?: string[];
                };
            };
        };
        responses: {
            /** @description `ArrangementResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.groups.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The group ID */
                group: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.groups.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The group ID */
                group: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    monitors?: string[];
                    name?: string;
                    servers?: string[];
                };
            };
        };
        responses: {
            /** @description `ArrangementResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ArrangementResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.incidents.index": {
        parameters: {
            query?: {
                customer_id?: number;
                from?: string;
                monitor_id?: string;
                open?: boolean;
                /** @description With open=1: only what is really down (1), or only the warnings (0); the overview asks for the outages first. */
                outage?: boolean;
                per_page?: number;
                server_id?: string;
                status?: "open" | "closed";
                subject?: "monitor" | "server";
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `IncidentResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: (components["schemas"]["IncidentResource"] & Record<string, never>)[];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.incidents.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The incident ID */
                incident: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Whoever may pause the monitor or server may mute its incidents (also through a share). */
                            can_mute: boolean;
                            deployments: components["schemas"]["DeploymentResource"][];
                            /** @description The probable cause in plain words (#127): what it means, the likely reasons, what to do. */
                            explanation: string;
                            monitor_target: string | null;
                            /** @description Newest first: what happened last (resolved?) is seen first. */
                            timeline: {
                                /** Format: date-time */
                                at: string | null;
                                /** @enum {string} */
                                event: "location_down" | "location_up";
                                location: string | null;
                            }[];
                        } & {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            /** @description An error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example
                         */
                        message: string;
                    };
                };
            };
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.interventions.index": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Interventions are paid from the balance: show it to those who can top up. */
                        balance: {
                            available: string;
                            currency: string;
                            reserved: string;
                        } | null;
                        data: {
                            access: {
                                host: string;
                                id: string;
                            } | null;
                            /** @description What the running fix does while the customer can only wait: working, or reporting (all data is there, the report is written). */
                            agent_phase: string;
                            alert: string | null;
                            analysis_id: number | null;
                            analysis_number: string | null;
                            /** @description What the customer approved for this order, by whom and when (null: no list, or not decided yet). */
                            approvals: {
                                decided_at: string | null;
                                decided_by: string | null;
                                intro: string;
                                items: unknown[];
                                status: string | null;
                                title: string;
                            } | null;
                            billing_state: string;
                            /** @description What the fix cost net: minutes that went back into the customer's minutes are not part of it. */
                            charged_amount: number | null;
                            /** @description Paid from the minutes and some went back: the billed minutes and where they came from, in one line (else null). */
                            charged_note: string | null;
                            /** Format: date-time */
                            completed_at: string | null;
                            contact: string | null;
                            /** Format: date-time */
                            created_at: string | null;
                            credit: number | null;
                            currency: string;
                            customer: string;
                            description: string;
                            estimated_minutes: number | null;
                            estimated_price: number | null;
                            estimated_price_tax: {
                                currency: string;
                                gross_total: number | null;
                                net: number | null;
                                /** @constant */
                                price_display: "net";
                                tax_amount: number | null;
                                tax_label: string;
                                tax_rate: unknown;
                            } | null;
                            id: number;
                            incident_id: number | null;
                            /** @description This order is a kind of job with a least and a most (shown before the order); billed are the real minutes between them. */
                            job: {
                                max_minutes: number;
                                max_price: number | null;
                                min_minutes: number;
                                min_price: number | null;
                                note: string | null;
                                type: string;
                                typical_max_minutes: number | null;
                                /**
                                 * @description Set by the system from the time such jobs really took (JobEstimates): the typical time (null without enough
                                 *     experience) and the text about it in the customer's language (null for jobs from before, the apps show the range).
                                 */
                                typical_min_minutes: number | null;
                                worked_minutes: number | null;
                            } | null;
                            kind: components["schemas"]["InterventionKind"];
                            /**
                             * @description What the customer may still send to the running fix by themselves.
                             *     "confirm": this viewer is asked before sending (the cost); "Don't ask again" switched it off for the account.
                             */
                            messages: ({
                                confirm: boolean;
                            } & {
                                [key: string]: unknown;
                            }) | null;
                            minutes: number | null;
                            monitor: {
                                id: string;
                                name: string;
                            } | null;
                            offer: {
                                /** @description The offered work needs the customer's approval (stage 2): the list is shown in the dialog of the order (null: none). */
                                approvals: {
                                    decided_at: string | null;
                                    decided_by: string | null;
                                    intro: string;
                                    items: unknown[];
                                    status: string | null;
                                    title: string;
                                } | null;
                                credit: number | null;
                                expires_at: null;
                                job: {
                                    max_minutes: number;
                                    max_price: number | null;
                                    min_minutes: number;
                                    min_price: number | null;
                                    note: string | null;
                                    type: string;
                                    typical_max_minutes: number | null;
                                    /**
                                     * @description Set by the system from the time such jobs really took (JobEstimates): the typical time (null without enough
                                     *     experience) and the text about it in the customer's language (null for jobs from before, the apps show the range).
                                     */
                                    typical_min_minutes: number | null;
                                    worked_minutes: number | null;
                                } | null;
                                minutes: number | null;
                                price: number | null;
                                price_tax: {
                                    currency: string;
                                    gross_total: number | null;
                                    net: number | null;
                                    /** @constant */
                                    price_display: "net";
                                    tax_amount: number | null;
                                    tax_label: string;
                                    tax_rate: unknown;
                                } | null;
                                /** @description The offered work needs a restart of the server: when it runs is chosen when ordering (null: no choice). */
                                restart_choice: {
                                    /** @description Wall time of the customer's zone, as the time field takes it ("2026-12-11T14:00"). */
                                    at: string;
                                    max: string;
                                    min: string;
                                    mode: string | null | ("now" | "updates_now");
                                    modes: unknown[];
                                    requested: boolean;
                                    server_offset_minutes: number | null;
                                    /** @description The server runs on another zone: its name and how many minutes it is ahead, for the small line below the field. */
                                    server_timezone: string | null;
                                    timezone: string;
                                    timezone_label: string;
                                    /** @description Minutes the zone is ahead of UTC right now: the app (no zone database) knows "today" and "in 9 min" from it. */
                                    timezone_offset_minutes: number;
                                } | null;
                            } | null;
                            /** @description Users the fix created whose one-time password waits to be shown once (names only; POST …/one-time-secret shows it). */
                            one_time_secrets: unknown[];
                            /** @description How an automatic fix ended (fixed, not_fixed, offer, checked); null when finished by hand. */
                            outcome: string | null;
                            payment_due: string | null;
                            payment_due_tax: {
                                currency: string;
                                gross_total: null | number;
                                net: string | null;
                                /** @constant */
                                price_display: "net";
                                tax_amount: number | null;
                                tax_label: string;
                                tax_rate: unknown;
                            } | null;
                            /**
                             * @description What we told the customer while the fix ran, oldest first.
                             *     Lines of the customer (phase customer, answer) and our answer to a message (reply, with the minutes it cost) included.
                             */
                            progress: {
                                at: string | null;
                                minutes: number | null;
                                phase: string | "work";
                                server: boolean;
                                text: string;
                            }[];
                            /** @description The number people see ("2611-0010"); links keep the id. */
                            public_number: string;
                            /** @description The fix is paused for the customer's answer. */
                            question: {
                                approvals: {
                                    decided_at: string | null;
                                    decided_by: string | null;
                                    intro: string;
                                    items: unknown[];
                                    status: string | null;
                                    title: string;
                                } | null;
                                asked_at: string | null;
                                expires_at: string | null;
                                options: unknown[];
                                restart_choice: {
                                    /** @description Wall time of the customer's zone, as the time field takes it ("2026-12-11T14:00"). */
                                    at: string;
                                    max: string;
                                    min: string;
                                    mode: string | null | ("now" | "updates_now");
                                    modes: unknown[];
                                    note: string | null;
                                    question: string;
                                    requested: boolean;
                                    server_offset_minutes: number | null;
                                    /** @description The server runs on another zone: its name and how many minutes it is ahead, for the small line below the field. */
                                    server_timezone: string | null;
                                    timezone: string;
                                    timezone_label: string;
                                    /** @description Minutes the zone is ahead of UTC right now: the app (no zone database) knows "today" and "in 9 min" from it. */
                                    timezone_offset_minutes: number;
                                } | null;
                                text: string;
                                /**
                                 * @description "restart_choice": the question is when the updates and the restart run, answered with the same form as when
                                 *     ordering (the ways, the time in the account's zone, the short question and the note of the fix); "text" says
                                 *     the ways in words for clients without the form, answered in the customer's own words. "text" otherwise.
                                 *     "approvals": the list of what needs the customer's approval, ticked point by point (only the open points);
                                 *     with "restart_choice" as well when the time of the restart is chosen in the same step.
                                 */
                                type: string | "text";
                                /** @description Nothing was changed on the server yet: the customer may still call the fix off (POST …/withdraw). */
                                withdrawable: string;
                            } | null;
                            queued: boolean;
                            rating: number | null;
                            rating_available: boolean;
                            rating_comment: string | null;
                            recheck_available: boolean;
                            recheck_of_id: number | null;
                            recheck_of_number: string | null;
                            recheck_until: null;
                            recheck_verdict: string | null;
                            /**
                             * @description The same report in the order it is shown: headline, the line about further findings (with the offer), the rest.
                             *     Null without a headline (finished by hand, older fixes): then the result is shown as it is.
                             *     "body" is everything below those lines as text (older apps); "details" the same without the list of the open
                             *     security updates when security_updates carries it. All of them use the layout of App\Support\ReportText.
                             */
                            report: {
                                also: string | null;
                                body: string;
                                details: string;
                                headline: string | null;
                            } | null;
                            /** @description When the updates and the restart run, as chosen when ordering (mode, at in UTC, the zone it was chosen in); null without a choice. */
                            restart_choice: {
                                /** Format: date-time */
                                at: string | null;
                                mode: string;
                                timezone: string;
                            } | null;
                            /** @description The work is done, the restart of the server waits for the time the customer named. */
                            restart_planned: {
                                /** Format: date-time */
                                at: string | null;
                                notify: boolean;
                                server_time: string;
                                timezone: string | null;
                            } | null;
                            result: string | null;
                            security_offer: {
                                description: string;
                                items: unknown[];
                                job: {
                                    max_minutes: number;
                                    max_price: number | null;
                                    min_minutes: number;
                                    min_price: number | null;
                                    note: string | null;
                                    type: string;
                                    typical_max_minutes: number | null;
                                    /**
                                     * @description Set by the system from the time such jobs really took (JobEstimates): the typical time (null without enough
                                     *     experience) and the text about it in the customer's language (null for jobs from before, the apps show the range).
                                     */
                                    typical_min_minutes: number | null;
                                    worked_minutes: number | null;
                                } | null;
                                minutes: number;
                                price: number | null;
                                price_tax: {
                                    currency: string;
                                    gross_total: number | null;
                                    net: number | null;
                                    /** @constant */
                                    price_display: "net";
                                    tax_amount: number | null;
                                    tax_label: string;
                                    tax_rate: unknown;
                                } | null;
                                reboot: boolean;
                                restart_choice: {
                                    /** @description Wall time of the customer's zone, as the time field takes it ("2026-12-11T14:00"). */
                                    at: string;
                                    max: string;
                                    min: string;
                                    mode: string | null | ("now" | "updates_now");
                                    modes: unknown[];
                                    requested: boolean;
                                    server_offset_minutes: number | null;
                                    /** @description The server runs on another zone: its name and how many minutes it is ahead, for the small line below the field. */
                                    server_timezone: string | null;
                                    timezone: string;
                                    timezone_label: string;
                                    /** @description Minutes the zone is ahead of UTC right now: the app (no zone database) knows "today" and "in 9 min" from it. */
                                    timezone_offset_minutes: number;
                                } | null;
                            } | null;
                            /** @description The open security updates of the report as a list (null: none, or the text lists them itself). */
                            security_updates: unknown[] | null;
                            server: {
                                id: string;
                                name: string;
                            } | null;
                            status: components["schemas"]["InterventionStatus"];
                            /** @description Everything is prepared, the work itself rests until the time the customer named. */
                            work_planned: {
                                /** Format: date-time */
                                at: string | null;
                                notify: boolean;
                                restart_after: boolean;
                                server_time: string;
                                timezone: string | null;
                                updates: boolean;
                            } | null;
                        }[];
                        /** @description Private customers pay each order in advance; what is left counts towards the next one. */
                        prepay: {
                            can_buy: boolean;
                            /** @description What the minutes are about enough for (quick and deep fixes, from their minutes above). */
                            covers: {
                                deep: number;
                                quick: number;
                            };
                            currencies: [
                                string
                            ];
                            currency: string;
                            deep_minutes: number;
                            expiry_months: number;
                            lots: string;
                            offer: ({
                                expires_at: string | unknown;
                                id: string | unknown;
                                local: [
                                    number
                                ];
                                price_tax: {
                                    currency: string;
                                    gross_total: null | number;
                                    net: string;
                                    /** @constant */
                                    price_display: "net";
                                    tax_amount: number | null;
                                    tax_label: string;
                                    tax_rate: unknown;
                                } | null;
                                reason: string | unknown;
                            } & {
                                [key: string]: unknown;
                            }) | null;
                            plan_months: number;
                            plans: unknown[];
                            plans_available: string;
                            quick_minutes: number;
                            /** @description A quick fix is billed by working time plus a minute, from this to quick_minutes. */
                            quick_minutes_min: number;
                            voucher_minutes: string;
                        } | null;
                        prices: {
                            /** @description Minutes "human_per_quarter_hour" pays; billed by the minute. */
                            block_minutes: number;
                            currency: string;
                            discount_percent: string | 0;
                            human_per_quarter_hour: number | null;
                            /** @description A quick fix that did not solve it is credited if the deep fix follows within these hours. */
                            offer_hours: number;
                            /** @description The most a quick fix costs (what it reserves): billed by working time plus quick_extra_minutes, at least quick_min_minutes. */
                            quick: number | null;
                            /** @constant */
                            quick_extra_minutes: 1;
                            quick_min_minutes: unknown;
                            tax: {
                                human_per_quarter_hour: {
                                    currency: string;
                                    gross_total: number | null;
                                    net: number | null;
                                    /** @constant */
                                    price_display: "net";
                                    tax_amount: number | null;
                                    tax_label: string;
                                    tax_rate: unknown;
                                } | null;
                                quick: {
                                    currency: string;
                                    gross_total: number | null;
                                    net: number | null;
                                    /** @constant */
                                    price_display: "net";
                                    tax_amount: number | null;
                                    tax_label: string;
                                    tax_rate: unknown;
                                } | null;
                            } | null;
                            visible: boolean;
                        };
                        /** @description Net prices for everyone; private customers also see the tax Stripe adds and the total. */
                        tax: {
                            [key: string]: unknown;
                        } | null;
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.locations.index": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            capabilities: string;
                            code: string;
                            country: string;
                            flag: string;
                            name: string;
                        }[];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Our API documentation on the website; not for a partner's own brand (its customers never see ours). */
                            api_docs_url: string | null;
                            /** @description Platform admin: may look at any customer (search, PUT /api/v1/me/viewing-customer). */
                            can_view_any_customer: boolean;
                            /** @description Ask before a message to a running fix is sent (its cost); "Don't ask again" in that dialog switches it off. */
                            confirm_fix_messages: boolean;
                            /** @description No answer (no network, back from sleep): pauses before the page asks again, and after how long hidden it reloads (#102). */
                            connection: {
                                /** @description Errors nobody caught are reported (POST mobile/client-errors): how the page holds back. */
                                client_errors: string;
                                note_after_ms: string;
                                quiet_retry_ms: string;
                                resume_after: string;
                                retry: string;
                            };
                            /** @description Where new monitors and servers go (the phone app reads these). */
                            create_in: {
                                id: number;
                                name: string;
                            }[];
                            create_in_default: number | null;
                            customers: {
                                id: number;
                                name: string;
                            }[];
                            default_customer_id: number | null;
                            deletion_after_hours: number;
                            /** Format: date-time */
                            deletion_requested_at: string | null;
                            email: string;
                            email_bounced: boolean;
                            email_verified: boolean;
                            id: number;
                            locale: string;
                            /** @description Suspended by the reseller's billing: the interface only shows the subscription page. */
                            must_pay: boolean;
                            name: string;
                            newsletter: {
                                available: string;
                                pending: boolean;
                                subscribed: boolean;
                            };
                            permissions: {
                                /** @description A money balance only for resellers (their pot); direct customers, private or business, have minutes. */
                                manage_balance: string;
                                manage_billing: string;
                                /** @description Own brand only for the platform and partners (resellers, white label); a direct customer has nothing to brand. */
                                manage_branding: string;
                                manage_channels: boolean;
                                /** @description Company data of the account (its name, #121): its owners, never the platform's own tenant. */
                                manage_company: string;
                                manage_customers: string;
                                manage_monitors: boolean;
                                manage_status_pages: boolean;
                                manage_team: boolean;
                                /** @description Resellers pay monitoring from it, everyone pays interventions from it. */
                                view_subscription: string;
                            };
                            plan: ({
                                over_limit: {
                                    deadline: string;
                                    keyword_checks: string;
                                    /** @description The same as finished lines in the user's language (clients show them as they are). */
                                    lines: string[];
                                    monitors: string;
                                    servers: string;
                                    since: string;
                                    ssl_checks: string;
                                    status_pages: string;
                                } | null;
                                upgrade_url: string | null | "/app/billing";
                            } & {
                                [key: string]: unknown;
                            }) | null;
                            platform: {
                                cname_target: string | null;
                                status_domain: string | null;
                                status_path: string;
                            };
                            /** @description Live updates over Reverb (null without it: the pages poll). */
                            realtime: {
                                key: string;
                                /** @constant */
                                path: "/ws";
                            } | null;
                            /** @description Tenant owners also hear the tenant channel (balance, invoices, plan, settings, customers). */
                            realtime_tenant: number | null;
                            /** @description Folded "Minute balance" in "My account" (web and phone app): what is left, without a call of its own. */
                            repairs: {
                                account: string;
                                minutes: string | null;
                                offered: boolean;
                            };
                            role: components["schemas"]["UserRole"];
                            /** @enum {string} */
                            role_label: "platform" | "owner" | "admin" | "viewer";
                            session_timeout: number | null;
                            /** @description What applies without an own choice (label of the "default" option). */
                            session_timeout_default: number;
                            session_timeout_effective: number;
                            session_timeout_options: string;
                            tenant: {
                                billing_mode: components["schemas"]["BillingMode"];
                                /** @description For the reminder on the overview (only who manages the billing sees it). */
                                billing_profile: {
                                    complete: string;
                                    move_to: string | null;
                                    needs_attention: string;
                                    /** @description A business may pay one-time purchases (minutes, fixes, top-ups) through PayPal too. */
                                    paypal: string;
                                    /** @description Banner on every page: the register rejected the saved VAT ID / the payment method has to be confirmed for a move. */
                                    tax_id_invalid: string;
                                } | null;
                                branding: {
                                    accent_color: unknown;
                                    custom_colors: string;
                                    favicon_url: string | null;
                                    logo_url: string | null;
                                    name: unknown;
                                    platform: string;
                                    primary_color: unknown;
                                    sender_email: string;
                                    sender_name: string;
                                    support_email: unknown;
                                    support_url: string;
                                    theme: string;
                                    wordmark: string | null;
                                };
                                is_default: boolean;
                                name: string;
                                slug: string;
                            } | null;
                            theme: unknown;
                            theme_chosen: boolean;
                            themes: unknown[];
                            timezone: string;
                            two_factor_enabled: boolean;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.monitors.index": {
        parameters: {
            query?: {
                customer_id?: number;
                /** @description Only these monitors (comma-separated ids): live updates reload just the changed ones. */
                ids?: string;
                lean?: boolean;
                per_page?: number;
                search?: string;
                status?: components["schemas"]["MonitorStatus"];
                with_stats?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"][];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMonitorRequest"];
            };
        };
        responses: {
            /** @description `MonitorResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    confirm_checks?: number;
                    confirm_locations?: number;
                    group_id?: number | null;
                    /** @description Seconds between checks; the plan sets the minimum. */
                    interval_seconds?: number;
                    /** @description Location codes (GET /locations). */
                    locations?: string[] | null;
                    name?: string;
                    /** @description Type-specific options (GET /check-types). */
                    options?: {
                        [key: string]: unknown;
                    } | null;
                    primary_location?: string | null;
                    /** @description URL, host name or address, depending on the type. */
                    target?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.auto-intervention": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.auto-intervention.servers": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Not enough balance or minutes today: said before switching on, with what happens on an outage. */
                            funding: {
                                /** @description The phone app names no balance or minutes (store rules), only what happens. */
                                app_notice: string | null;
                                covered: string;
                                /** @enum {string} */
                                link: "/app/plans#plans" | "/app/balance";
                                link_text: string;
                                notice: string | null;
                            } | null;
                            /** @description The machine of a monitor (by the web server's domains or any of its addresses): preselected when ordering a fix. */
                            machine: {
                                access_ids: unknown[];
                                known: string;
                                server_ids: unknown[];
                            } | null;
                            /** @description Private customers: automatic fixes run from the plan's included minutes (and the minute voucher). */
                            prepay: {
                                minutes: string;
                                plan_until: string | null;
                            } | null;
                            /** @description Those that fit the address first, marked; the customer still has to choose one. */
                            servers: {
                                hosts: string[];
                                id: number;
                                matches: boolean;
                            }[];
                            /** @description Always empty: app versions up to 1.0.10 preselected this server. Nothing is preselected any more. */
                            suggested: null;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.daily-uptime": {
        parameters: {
            query?: {
                days?: number;
            };
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            date: string;
                            uptime: number | null;
                        }[] | unknown[];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.findings.ignore": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                finding: string;
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.findings.restore": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                finding: string;
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.mails": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Array of `ReceivedMailResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ReceivedMailResource"][];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.monitors.pause": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @enum {string|null} */
                    duration?: "1h" | "2h" | "4h" | "24h" | "manual" | null;
                };
            };
        };
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.response-times": {
        parameters: {
            query?: {
                range?: "24h" | "7d" | "30d";
            };
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            locations: string;
                            range: string | "24h";
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.monitors.resume": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `MonitorResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MonitorResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            /** @description An error */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example Paused because the prepaid balance is used up. It resumes automatically after a top-up.
                         */
                        message: string;
                    };
                };
            };
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["PlanLimitReached"];
        };
    };
    "v1.monitors.uptime": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The monitor UUID */
                monitor: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            [key: string]: number | null;
                        } | unknown[];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.notification-channel-types": {
        parameters: {
            query?: {
                customer_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: [
                            {
                                available: boolean;
                                /** @description A way to fill the form by itself ("telegram": our bot notes the chat). */
                                connect: null;
                                events: unknown[];
                                fields: [
                                    {
                                        /** @constant */
                                        help: "channels.phone.numberHint";
                                        /** @constant */
                                        input: "tel";
                                        /** @constant */
                                        key: "number";
                                        /** @constant */
                                        label: "channels.phone.number";
                                        /** @constant */
                                        max: 20;
                                        mono: boolean;
                                        /** @constant */
                                        placeholder: "+1 555 123 4567";
                                        required: boolean;
                                        secret: boolean;
                                    }
                                ];
                                help: null;
                                hint: string;
                                label: string;
                                link: null;
                                name: string;
                                paid: boolean;
                                /** @description The texts of these keys in the user's language (English where missing): a client that does not know a key yet shows them. */
                                texts: string;
                                type: string;
                                /** @description Costs units of this kind ("sms", "call"): quota and credits are shown with it. */
                                units: string;
                                /**
                                 * @description "phone": the number must be confirmed by calling us before it is used.
                                 * @constant
                                 */
                                verify: "phone";
                            },
                            {
                                available: boolean;
                                /** @description A way to fill the form by itself ("telegram": our bot notes the chat). */
                                connect: null;
                                events: unknown[];
                                fields: [
                                    {
                                        help: null;
                                        /** @constant */
                                        input: "url";
                                        /** @constant */
                                        key: "url";
                                        /** @constant */
                                        label: "channels.url";
                                        /** @constant */
                                        max: 2048;
                                        mono: boolean;
                                        /** @constant */
                                        placeholder: "https://";
                                        required: boolean;
                                        secret: boolean;
                                    }
                                ];
                                help: null;
                                hint: null;
                                label: string;
                                link: {
                                    /** @constant */
                                    label: "channels.docsLink";
                                    /** @constant */
                                    path: "/app/help/webhooks";
                                };
                                /** @constant */
                                name: "Webhook";
                                paid: boolean;
                                /** @description The texts of these keys in the user's language (English where missing): a client that does not know a key yet shows them. */
                                texts: string;
                                type: string;
                                /** @description Costs units of this kind ("sms", "call"): quota and credits are shown with it. */
                                units: null;
                                /** @description "phone": the number must be confirmed by calling us before it is used. */
                                verify: null;
                            },
                            {
                                available: boolean;
                                /**
                                 * @description A way to fill the form by itself ("telegram": our bot notes the chat).
                                 * @constant
                                 */
                                connect: "telegram";
                                events: unknown[];
                                fields: [
                                    {
                                        help: null;
                                        /** @constant */
                                        input: "text";
                                        /** @constant */
                                        key: "chat_id";
                                        /** @constant */
                                        label: "channels.chatId";
                                        /** @constant */
                                        max: 65;
                                        mono: boolean;
                                        placeholder: string;
                                        required: boolean;
                                        secret: boolean;
                                    }
                                ];
                                help: null;
                                hint: null;
                                label: string;
                                link: null;
                                /** @constant */
                                name: "Telegram";
                                paid: boolean;
                                /** @description The texts of these keys in the user's language (English where missing): a client that does not know a key yet shows them. */
                                texts: string;
                                type: string;
                                /** @description Costs units of this kind ("sms", "call"): quota and credits are shown with it. */
                                units: null;
                                /** @description "phone": the number must be confirmed by calling us before it is used. */
                                verify: null;
                            },
                            {
                                available: boolean;
                                /** @description A way to fill the form by itself ("telegram": our bot notes the chat). */
                                connect: null;
                                events: unknown[];
                                fields: string[];
                                help: null;
                                /** @constant */
                                hint: "channels.pushHint";
                                label: string;
                                link: null;
                                /** @constant */
                                name: "Push";
                                paid: boolean;
                                /** @description The texts of these keys in the user's language (English where missing): a client that does not know a key yet shows them. */
                                texts: string;
                                type: string;
                                /** @description Costs units of this kind ("sms", "call"): quota and credits are shown with it. */
                                units: null;
                                /** @description "phone": the number must be confirmed by calling us before it is used. */
                                verify: null;
                            }
                        ];
                        recipient: {
                            can_add: string;
                            confirm_days: number;
                            fields: [
                                {
                                    help: null;
                                    /** @constant */
                                    input: "email";
                                    /** @constant */
                                    key: "email";
                                    /** @constant */
                                    label: "channels.recipients.email";
                                    /** @constant */
                                    max: 255;
                                    mono: boolean;
                                    /** @constant */
                                    placeholder: "name@example.com";
                                    required: boolean;
                                    secret: boolean;
                                }
                            ];
                            limit: string | null;
                            phone_field: {
                                /** @constant */
                                help: "channels.phone.numberHint";
                                /** @constant */
                                input: "tel";
                                /** @constant */
                                key: "number";
                                /** @constant */
                                label: "channels.recipients.phone";
                                /** @constant */
                                max: 20;
                                mono: boolean;
                                /** @constant */
                                placeholder: "+1 555 123 4567";
                                required: boolean;
                                secret: boolean;
                            } | null;
                            phone_types: {
                                label: string;
                                type: string;
                                units: string;
                            }[];
                            texts: string;
                            type: string;
                            used: string | 0;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.notification-channels.index": {
        parameters: {
            query?: {
                customer_id?: number;
                per_page?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `NotificationChannelResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NotificationChannelResource"][];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.notification-channels.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotificationChannelRequest"];
            };
        };
        responses: {
            /** @description `NotificationChannelResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NotificationChannelResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.notification-channels.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notification channel ID */
                notificationChannel: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `NotificationChannelResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NotificationChannelResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.notification-channels.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notification channel ID */
                notificationChannel: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotificationChannelRequest"];
            };
        };
        responses: {
            /** @description `NotificationChannelResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NotificationChannelResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.notification-channels.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notification channel ID */
                notificationChannel: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.notification-channels.confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notification channel ID */
                notificationChannel: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        status: "confirmation_sent";
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            /** @description An error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example This address is already confirmed.
                         */
                        message: string;
                    };
                };
            };
            /**
             * @description An error
             *
             *     An error
             */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example The confirmation mail was just sent. Please check the inbox (and the spam folder).
                         */
                        message: string;
                    } | {
                        /** @description Error overview. */
                        message: string;
                    };
                };
            };
        };
    };
    "v1.notification-channels.test": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notification channel ID */
                notificationChannel: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    event?: string | null;
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        detail: null;
                        duration_ms: null;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        reason: null;
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: string;
                        duration_ms: null;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        /** @constant */
                        reason: "failed";
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: null;
                        duration_ms: null;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        /** @constant */
                        reason: "no_devices";
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: null;
                        duration_ms: null;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        reason: string;
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: string | null;
                        duration_ms: number;
                        event: string;
                        http_status: string;
                        ok: string;
                        reason: string | null;
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: string;
                        duration_ms: number;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        /** @enum {string} */
                        reason: "timeout" | "dns" | "tls" | "connect";
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: string;
                        duration_ms: null;
                        event: string;
                        http_status: null;
                        ok: boolean;
                        /** @constant */
                        reason: "refused";
                        /** @enum {string} */
                        status: "sent" | "failed";
                    } | {
                        detail: string | null;
                        duration_ms: number;
                        event: string;
                        http_status: number;
                        ok: boolean;
                        /** @enum {string|null} */
                        reason: "http" | null;
                        /** @enum {string} */
                        status: "sent" | "failed";
                    };
                };
            };
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        status: "confirmation_sent";
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.notification-channels.telegram-link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            code: string;
                            url: string;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        message: "Telegram is not available right now. Please enter the chat ID by hand.";
                    };
                };
            };
        };
    };
    "v1.notification-channels.telegram-link.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            chat_id: string;
                            title: string | null;
                        } | null;
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.server-enrollments.index": {
        parameters: {
            query?: {
                customer_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Array of `ServerEnrollmentResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerEnrollmentResource"][];
                        meta: {
                            default_validity: string;
                            supported_systems: {
                                freebsd: [
                                    "amd64",
                                    "arm64"
                                ];
                                linux: [
                                    "amd64",
                                    "arm64"
                                ];
                            };
                            validities: unknown[];
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
        };
    };
    "v1.server-enrollments.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Partner and admin accounts only: the customer it belongs to. Leave out with a customer's own account. */
                    customer_id?: number;
                    /** @enum {string} */
                    validity?: "2h" | "1d" | "10d" | "30d" | "unlimited";
                };
            };
        };
        responses: {
            /** @description `ServerEnrollmentResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerEnrollmentResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.server-enrollments.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server enrollment UUID */
                serverEnrollment: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ServerEnrollmentResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerEnrollmentResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.server-enrollments.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server enrollment UUID */
                serverEnrollment: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.index": {
        parameters: {
            query?: {
                /** @description Only these servers (comma-separated ids): live updates reload just the changed ones. */
                ids?: string;
                lean?: boolean;
                per_page?: number;
                /** @description Only the fields of the lists and overview tiles (earlier web and app); older apps get everything. */
                slim?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"][];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.servers.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Partner and admin accounts only: the customer it belongs to. Leave out with a customer's own account. */
                    customer_id?: number;
                    name: string;
                };
            };
        };
        responses: {
            /** @description `ServerResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.servers.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description The field "Group" (#110): a group of the user's view, null for "no group". */
                    group_id?: number | null;
                    name?: string;
                    services?: string[];
                    thresholds: {
                        agent_nodata_minutes: number;
                        cpu_max: number;
                        filesystems: {
                            crit?: number;
                            warn?: number;
                        }[];
                        fs_crit: number;
                        fs_exclude: string | null;
                        /** @description Ticked disks and interfaces (rows of name and monitored); the engine's expressions are built from them. */
                        fs_monitored: {
                            monitored: boolean;
                            name: string;
                        }[];
                        fs_types: string | null;
                        fs_warn: number;
                        inode_warn: number;
                        load_max_per_cpu: number;
                        /** @enum {string} */
                        load_profile: "auto" | "small" | "medium" | "large" | "normal" | "relaxed" | "sensitive" | "custom";
                        mem_min_pavail: number;
                        net_exclude: string | null;
                        net_monitored: {
                            monitored: boolean;
                            name: string;
                        }[];
                        /** @description Swap alarm (#130): pages moved per second, and for how many minutes without a pause. */
                        swap_activity_max: number;
                        swap_activity_minutes: number;
                    };
                };
            };
        };
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.servers.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.auto-intervention": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.auto-intervention.servers": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @description Not enough balance or minutes today: said before switching on, with what happens on an outage. */
                            funding: {
                                /** @description The phone app names no balance or minutes (store rules), only what happens. */
                                app_notice: string | null;
                                covered: string;
                                /** @enum {string} */
                                link: "/app/plans#plans" | "/app/balance";
                                link_text: string;
                                notice: string | null;
                            } | null;
                            /** @description The machine of a monitor (by the web server's domains or any of its addresses): preselected when ordering a fix. */
                            machine: {
                                access_ids: unknown[];
                                known: string;
                                server_ids: unknown[];
                            } | null;
                            /** @description Private customers: automatic fixes run from the plan's included minutes (and the minute voucher). */
                            prepay: {
                                minutes: string;
                                plan_until: string | null;
                            } | null;
                            /** @description Those that fit the address first, marked; the customer still has to choose one. */
                            servers: {
                                hosts: string[];
                                id: number;
                                matches: boolean;
                            }[];
                            /** @description Always empty: app versions up to 1.0.10 preselected this server. Nothing is preselected any more. */
                            suggested: null;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.install-agent": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    access_id?: string;
                };
            };
        };
        responses: {
            /** @description `ServerResource` */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            /** @description An error */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example Temporarily unavailable, please try again in a minute.
                         */
                        message: string;
                    };
                };
            };
        };
    };
    "v1.servers.install-token": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.servers.metrics": {
        parameters: {
            query?: {
                range?: "24h" | "7d" | "30d";
            };
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            range: string | "24h";
                            series: string;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.servers.pause": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @enum {string|null} */
                    duration?: "1h" | "2h" | "4h" | "24h" | "manual" | null;
                };
            };
        };
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.servers.resume": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The server UUID */
                server: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `ServerResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerResource"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            /** @description An error */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Error overview.
                         * @example Paused because the prepaid balance is used up. It resumes automatically after a top-up.
                         */
                        message: string;
                    };
                };
            };
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["PlanLimitReached"];
        };
    };
    "v1.status-pages.index": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated set of `StatusPageResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageResource"][];
                        links: {
                            first: string | null;
                            last: string | null;
                            next: string | null;
                            prev: string | null;
                        };
                        meta: {
                            current_page: number;
                            from: number | null;
                            last_page: number;
                            /** @description Generated paginator links. */
                            links: {
                                active: boolean;
                                label: string;
                                url: string | null;
                            }[];
                            /** @description Base path for paginator generated URLs. */
                            path: string | null;
                            /** @description Number of items shown per page. */
                            per_page: number;
                            /** @description Number of the last item in the slice. */
                            to: number | null;
                            /** @description Total number of items being paginated. */
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
        };
    };
    "v1.status-pages.store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StatusPageRequest"];
            };
        };
        responses: {
            /** @description `StatusPageResource` */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageResource"] & Record<string, never>;
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.status-pages.show": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description `StatusPageResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageResource"] & Record<string, never>;
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.status-pages.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StatusPageRequest"];
            };
        };
        responses: {
            /** @description `StatusPageResource` */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageResource"] & Record<string, never>;
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.status-pages.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.status-pages.notices.store": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StatusPageNoticeRequest"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageNotice"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.status-pages.notices.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notice ID */
                notice: number;
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StatusPageNoticeRequest"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatusPageNotice"];
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
            422: components["responses"]["ValidationException"];
        };
    };
    "v1.status-pages.notices.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The notice ID */
                notice: number;
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.status-pages.subscribers.index": {
        parameters: {
            query?: {
                per_page?: number;
            };
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            confirmed_at: string | null;
                            created_at: string | null;
                            email: string;
                            id: number;
                            locale: string;
                        }[];
                        meta: {
                            confirmed: number;
                            current_page: number;
                            last_page: number;
                            limit: number | null;
                            total: number;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.status-pages.subscribers.destroy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
                /** @description The subscriber ID */
                subscriber: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
    "v1.status-pages.subscribers.export": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The status page id */
                statusPage: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            url: string;
                        };
                    };
                };
            };
            401: components["responses"]["AuthenticationException"];
            403: components["responses"]["AuthorizationException"];
            404: components["responses"]["ModelNotFoundException"];
        };
    };
}
