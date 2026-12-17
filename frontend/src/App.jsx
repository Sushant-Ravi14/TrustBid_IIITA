import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import CountdownTimer from "./components/CountdownTimer";
import PhaseBadge from "./components/PhaseBadge";

const PHASES = [
  { name: "COMMIT", desc: "Sealed bids accepted with staked ETH deposit" },
  { name: "REVEAL", desc: "Bidders reveal bid amount and secret passphrase" },
  { name: "ENDED", desc: "Reveal window closed, awaiting settlement" },
  { name: "SETTLED", desc: "NFT transferred to winner and funds settled" },
  { name: "DISPUTED", desc: "Escalated to Jury DAO for resolution" },
];

function App() {
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [expiredCount, setExpiredCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleResetDemo = () => {
    setNowSec(Math.floor(Date.now() / 1000));
    setExpiredCount(0);
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        paddingBlock: "12px",
      }}
    >
      <Card
        title="TrustBid UI Foundation"
        subtitle="CSS design tokens, PhaseBadge, CountdownTimer, Card, and Button components"
        headerAction={<PhaseBadge phase="COMMIT" />}
      >
        <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
          Reusable frontend design tokens and components built for desktop and mobile viewports.
        </p>
      </Card>

      <Card
        title="Auction Phase Tokens & PhaseBadge"
        subtitle="Color tokens for COMMIT, REVEAL, ENDED, SETTLED, and DISPUTED states"
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
          }}
        >
          {PHASES.map((item) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "12px",
                borderRadius: "var(--radius-md)",
                background: "var(--bg-primary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <div>
                <PhaseBadge phase={item.name} />
              </div>
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        <Card
          title="CountdownTimer"
          subtitle="Live Unix timestamp countdown (HH:MM:SS) stopping at 00:00:00"
          footer={
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Deadline reached callbacks: {expiredCount}
              </span>
              <Button variant="secondary" size="sm" onClick={handleResetDemo}>
                Reset 10s Timer
              </Button>
            </div>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <CountdownTimer label="Commit Phase" deadline={nowSec + 5425} />
            <CountdownTimer label="Reveal Urgent" deadline={nowSec + 145} />
            <CountdownTimer
              label="Live 10s Demo"
              deadline={nowSec + 10}
              onExpire={() => setExpiredCount((count) => count + 1)}
            />
            <CountdownTimer label="Ended Deadline" deadline={nowSec - 30} />
          </div>
        </Card>

        <Card
          variant="interactive"
          title="Card & Button Components"
          subtitle="Variants, sizes, disabled, loading, and full-width states"
          headerAction={<PhaseBadge phase="REVEAL" size="sm" />}
          footer={
            <Button
              fullWidth
              loading={isLoading}
              onClick={() => setIsLoading((prev) => !prev)}
            >
              {isLoading ? "Submitting Sealed Bid..." : "Toggle Loading State"}
            </Button>
          }
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Button variant="primary" size="sm">Primary</Button>
            <Button variant="secondary" size="sm">Secondary</Button>
            <Button variant="outline" size="sm">Outline</Button>
            <Button variant="ghost" size="sm">Ghost</Button>
            <Button variant="danger" size="sm">Danger</Button>
            <Button variant="primary" size="sm" disabled>Disabled</Button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "6px" }}>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default App;
