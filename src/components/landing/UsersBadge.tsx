/* The users badge on a pricing card: a light green pill with a round polished metal coin (bronze, silver or gold by
   plan) holding the users icon. Only the gold coin moves: a gold ring, a ripple, a sweep of light and a sparkle. */

function UsersIcon() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
            <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
            <path d="M21.5 20a6.5 6.5 0 0 0-4-6" />
        </svg>
    );
}

export function UsersBadge({ tier, label, live, title }: { tier: number; label: string; live: boolean; title?: string }) {
    return (
        <span className={`pc-users pc-tier-${tier}${live ? " pc-users-live" : ""}`} title={title}>
            <span className="pc-users-ic">
                <UsersIcon />
                {tier === 2 ? <span className="pc-spark" aria-hidden="true" /> : null}
            </span>
            {label}
        </span>
    );
}
