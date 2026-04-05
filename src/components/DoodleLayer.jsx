import React from "react";
import FloatingDoodle from "./FloatingDoodle";
import {
  Terminal,
  GitBranch,
  Bug,
  Cloud,
  Database,
  BracketsCurly,
  Hash,
  Lightning,
  Rocket,
  Coffee,
  Heart,
  Star,
  Code,
  Flask,
  Cube,
  Sparkle,
  Brain,
  PuzzlePiece,
  Atom,
  Gear,
  Globe,
  Laptop,
  Command,
  Cpu,
  GitCommit,
  Plugs,
  Robot,
  Sigma,
  Tree,
  Waveform,
  WifiHigh,
  Compass,
  Fingerprint,
  GameController,
} from "@phosphor-icons/react";

const items = [
  // ── Hero area ──
  { Icon: Terminal, top: "4rem", right: "8%", float: "a", size: 36, rot: -12 },
  { Icon: Star, top: "3rem", right: "30%", float: "b", size: 28, rot: 20 },
  { Icon: BracketsCurly, top: "13rem", right: "6%", float: "b", size: 32, rot: -8 },
  { Icon: Sparkle, top: "8rem", left: "8%", float: "a", size: 26, rot: 15 },
  { Icon: Command, top: "6rem", left: "22%", float: "b", size: 22, rot: -30 },
  { Icon: Atom, top: "15rem", right: "26%", float: "a", size: 24, rot: 25 },
  { Icon: Compass, top: "11rem", left: "16%", float: "b", size: 20, rot: -18 },

  // ── About area ──
  { Icon: Coffee, top: "28rem", right: "8%", float: "a", size: 32, rot: -18 },
  { Icon: Lightning, top: "32rem", left: "10%", float: "b", size: 28, rot: 25 },
  { Icon: Globe, top: "26rem", left: "22%", float: "a", size: 22, rot: 10 },
  { Icon: Fingerprint, top: "35rem", right: "24%", float: "b", size: 24, rot: -28 },

  // ── Experience area ──
  { Icon: GitBranch, top: "46rem", left: "8%", float: "a", size: 34, rot: -10 },
  { Icon: Bug, top: "54rem", right: "8%", float: "b", size: 30, rot: 30 },
  { Icon: Hash, top: "62rem", left: "15%", float: "b", size: 28, rot: -22 },
  { Icon: Gear, top: "50rem", right: "25%", float: "a", size: 24, rot: 18 },
  { Icon: GitCommit, top: "58rem", left: "22%", float: "b", size: 22, rot: -14 },
  { Icon: Laptop, top: "66rem", right: "15%", float: "a", size: 26, rot: 22 },

  // ── Skills area ──
  { Icon: Cloud, top: "76rem", right: "8%", float: "a", size: 36, rot: 8 },
  { Icon: Database, top: "82rem", left: "8%", float: "b", size: 32, rot: -15 },
  { Icon: Brain, top: "88rem", right: "20%", float: "a", size: 30, rot: 18 },
  { Icon: Cpu, top: "78rem", left: "24%", float: "b", size: 24, rot: -25 },
  { Icon: Plugs, top: "85rem", right: "30%", float: "a", size: 22, rot: 32 },
  { Icon: Waveform, top: "92rem", left: "16%", float: "b", size: 26, rot: -12 },

  // ── Projects area ──
  { Icon: Rocket, top: "100rem", left: "8%", float: "b", size: 34, rot: -35 },
  { Icon: Code, top: "108rem", right: "6%", float: "a", size: 32, rot: 12 },
  { Icon: PuzzlePiece, top: "116rem", left: "14%", float: "a", size: 30, rot: -20 },
  { Icon: Flask, top: "114rem", right: "16%", float: "b", size: 28, rot: 28 },
  { Icon: Robot, top: "104rem", right: "28%", float: "a", size: 26, rot: -16 },
  { Icon: Sigma, top: "110rem", left: "24%", float: "b", size: 22, rot: 20 },
  { Icon: GameController, top: "120rem", right: "24%", float: "a", size: 24, rot: -10 },
  { Icon: Tree, top: "122rem", left: "18%", float: "b", size: 22, rot: 35 },

  // ── Contact area ──
  { Icon: Heart, top: "132rem", right: "10%", float: "a", size: 30, rot: -14 },
  { Icon: Cube, top: "136rem", left: "8%", float: "b", size: 28, rot: 22 },
  { Icon: BracketsCurly, top: "140rem", right: "22%", float: "b", size: 32, rot: -8 },
  { Icon: WifiHigh, top: "134rem", left: "24%", float: "a", size: 24, rot: 16 },
  { Icon: Star, top: "142rem", left: "16%", float: "a", size: 20, rot: -26 },
  { Icon: Sparkle, top: "138rem", right: "32%", float: "b", size: 22, rot: 30 },
];

const DoodleLayer = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
      {items.map((d, i) => (
        <FloatingDoodle
          key={i}
          className={`pointer-events-auto hidden lg:block ${d.float === "a" ? "animate-float" : "animate-float-delayed"}`}
          style={{
            position: "absolute",
            top: d.top,
            ...(d.left ? { left: d.left } : {}),
            ...(d.right ? { right: d.right } : {}),
          }}
        >
          <div style={{ transform: `rotate(${d.rot}deg)` }}>
            <d.Icon
              size={d.size}
              weight="regular"
              className="text-accent opacity-20 hover:opacity-45 transition-opacity duration-300"
            />
          </div>
        </FloatingDoodle>
      ))}
    </div>
  );
};

export default DoodleLayer;
