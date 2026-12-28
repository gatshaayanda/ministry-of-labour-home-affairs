import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";

export default function GamesRoomPage() {
  return (
    <main className="ministry-games-room">
      <div className="ministry-games-room-wrap">
        <div className="ministry-games-room-top">
          <Link href="/" className="ministry-games-room-back"><ArrowLeft size={16}/> Ministry home</Link>
          <MinistryLanguageToggle />
        </div>
        <header className="ministry-games-room-heading">
          <span className="ministry-games-room-kicker">A LITTLE FUN FOR THE JOURNEY</span>
          <h1>Games Room</h1>
          <p>A place for simple games you can enjoy offline — on the road, at home or when visiting gae.</p>
        </header>
        <section className="ministry-games-room-empty" aria-labelledby="ministry-games-room-empty-title">
          <span className="ministry-games-room-icon" aria-hidden="true"><Gamepad2 size={28}/></span>
          <h2 id="ministry-games-room-empty-title">Your games will be here</h2>
          <p>The room is ready for the games you’ll be bringing. We’ll add them here and make sure each one can be played without an internet connection.</p>
        </section>
      </div>
    </main>
  );
}
