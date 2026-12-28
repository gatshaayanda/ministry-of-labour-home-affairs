import Link from "next/link";
import { ArrowLeft, CarFront, Orbit, Trees } from "lucide-react";
import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";
import "./games-room.css";
export const metadata = { title: "Games Room | Ministry of Labour and Home Affairs", description: "A selection of games to enjoy." };
const games = [
 { href: "/games/big-brothers-racing", name: "Big Brothers Racing", detail: "3D racing · Steering, NOS and track driving", icon: CarFront },
 { href: "/games/ggl-space", name: "GGL Space", detail: "Space exploration · Flight, civilisation and discovery", icon: Orbit },
 { href: "/games/khoi-khoi-san", name: "Khoi Khoi San Impala Hunt", detail: "Botswana-inspired savanna · Explore and hunt", icon: Trees },
];
export default function GamesRoomPage() { return <main className="ministry-games-room"><div className="ministry-games-room-wrap"><div className="ministry-games-room-top"><Link href="/" className="ministry-games-room-back"><ArrowLeft size={16}/> Ministry home</Link><MinistryLanguageToggle /></div><header className="ministry-games-room-heading"><span className="ministry-games-room-kicker">A LITTLE FUN FOR THE JOURNEY</span><h1>Games Room</h1><p>Choose a game and take a break.</p></header><section className="games-room-grid" aria-label="Available games">{games.map(game=>{const Icon=game.icon;return <Link className="games-room-card" href={game.href} key={game.href}><span className="games-room-icon"><Icon size={25}/></span><span className="games-room-card-copy"><strong>{game.name}</strong><small>{game.detail}</small></span><span className="games-room-arrow">↗</span></Link>;})}</section></div></main>; }
