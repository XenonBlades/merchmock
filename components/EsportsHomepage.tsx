'use client';

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const navItems = ['Home', 'Team', 'Players', 'Tournaments', 'Shop', 'Partners', 'Contact'];

const stats = [
  ['10M+', 'Fans', 'A nationwide community built around clutch finishes and fearless gameplay.'],
  ['100+', 'Tournament Appearances', 'From national leagues to global invitational stages.'],
  ['Multiple', 'Championship Titles', 'A trophy cabinet defined by elite BGMI consistency.'],
  ['Global', 'Recognition', 'India’s competitive fire translated for the world stage.']
];

const players = [
  { ign: 'Omega', role: 'IGL / Strategist', tone: 'from-red-600 via-zinc-900 to-black', socials: ['IG', 'YT', 'X'] },
  { ign: 'Goblin', role: 'Entry Fragger', tone: 'from-[#ff1e2d] via-[#381015] to-black', socials: ['IG', 'YT', 'X'] },
  { ign: 'Akshat', role: 'Assaulter', tone: 'from-red-800 via-zinc-950 to-[#180509]', socials: ['IG', 'YT', 'X'] },
  { ign: 'Neyo', role: 'Support / Clutch', tone: 'from-[#2a2d35] via-black to-red-950', socials: ['IG', 'YT', 'X'] }
];

const tournaments = [
  { event: 'BGMI Pro Series', place: 'Champions', prize: '₹75,00,000', meta: 'Grand Finals' },
  { event: 'India Invitational', place: '#2 Overall', prize: '₹28,00,000', meta: 'Lan Arena' },
  { event: 'Masters Series', place: 'Top 3', prize: '₹18,50,000', meta: 'Prime Time' },
  { event: 'Asia Scrim Elite', place: 'MVP Squad', prize: '₹9,00,000', meta: 'Regional' }
];

const products = [
  { name: 'iQOO SOUL Pro Jersey', price: '₹2,999', tag: 'Match Issue', gradient: 'from-red-600 via-black to-zinc-800' },
  { name: 'Crimson Strike Hoodie', price: '₹4,499', tag: 'Winter Drop', gradient: 'from-zinc-700 via-black to-red-950' },
  { name: 'Founders Limited Kit', price: '₹6,999', tag: 'Limited 500', gradient: 'from-red-800 via-[#15151a] to-black' }
];

const sponsors = ['iQOO', 'MONSTER ENERGY', 'S8UL', 'BGMI', 'NODWIN', 'ROOTER'];
const socials = [
  ['Discord', 'Scrims, watch parties, member drops', 'COMMUNITY'],
  ['Instagram', 'Behind-the-scenes reels and roster moments', '@iqoosoul'],
  ['YouTube', 'Highlights, documentaries, tournament VODs', '1M+ SUBS'],
  ['X', 'Live match updates and roster announcements', 'BREAKING']
];

function SectionTitle({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-black uppercase tracking-[0.42em] text-crimson">{kicker}</p>
      <h2 className="font-display text-4xl font-black uppercase tracking-[-0.04em] text-white md:text-6xl">{title}</h2>
      {copy ? <p className="mt-5 text-base leading-7 text-zinc-400 md:text-lg">{copy}</p> : null}
    </motion.div>
  );
}

function NeonButton({ children, variant = 'primary' }: { children: React.ReactNode; variant?: 'primary' | 'ghost' }) {
  return (
    <motion.a
      href="#highlights"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={
        variant === 'primary'
          ? 'group relative overflow-hidden rounded-full bg-crimson px-7 py-4 text-sm font-black uppercase tracking-[0.22em] text-white shadow-glow'
          : 'rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-black uppercase tracking-[0.22em] text-white backdrop-blur-xl hover:border-crimson/70 hover:text-crimson'
      }
    >
      {variant === 'primary' ? <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" /> : null}
      <span className="relative">{children}</span>
    </motion.a>
  );
}

function PlayerRender() {
  return (
    <motion.div initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative mx-auto h-[520px] w-full max-w-[520px] lg:h-[690px]">
      <div className="absolute inset-8 animate-pulseGlow rounded-full bg-crimson/40" />
      <motion.div animate={{ y: [0, -18, 0], rotate: [0, -1.4, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="player-mask absolute inset-x-8 bottom-0 top-6 overflow-hidden border border-crimson/35 bg-gradient-to-br from-[#181920] via-[#08080a] to-black shadow-glow">
        <div className="absolute inset-0 bg-carbon opacity-40" />
        <div className="absolute left-1/2 top-16 h-28 w-28 -translate-x-1/2 rounded-full border border-red-200/15 bg-gradient-to-br from-zinc-200 via-zinc-500 to-zinc-900 shadow-[0_0_70px_rgba(255,30,45,0.65)]" />
        <div className="absolute left-1/2 top-48 h-64 w-72 -translate-x-1/2 rounded-t-[5rem] border border-white/10 bg-gradient-to-br from-[#2c2f38] via-[#101116] to-[#050505]" />
        <div className="absolute left-[17%] top-56 h-44 w-20 -rotate-12 rounded-full bg-gradient-to-b from-zinc-700 to-black" />
        <div className="absolute right-[17%] top-56 h-44 w-20 rotate-12 rounded-full bg-gradient-to-b from-zinc-700 to-black" />
        <div className="absolute left-1/2 top-56 -translate-x-1/2 font-display text-8xl font-black italic tracking-[-0.12em] text-crimson/90">SOUL</div>
        <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-crimson/35 via-black/40 to-transparent" />
      </motion.div>
      {['△', '◇', '✕', '◌', '▱'].map((symbol, index) => (
        <motion.span key={symbol} animate={{ y: [0, -22, 0], opacity: [0.35, 0.9, 0.35] }} transition={{ duration: 3.5 + index, repeat: Infinity, delay: index * 0.4 }} className="absolute text-2xl font-black text-crimson/70" style={{ left: `${10 + index * 19}%`, top: `${12 + (index % 3) * 22}%` }}>
          {symbol}
        </motion.span>
      ))}
      <div className="absolute bottom-16 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">Current Objective</p>
        <p className="mt-1 font-display text-2xl font-black uppercase text-white">Rewrite the Endgame</p>
      </div>
    </motion.div>
  );
}

export default function EsportsHomepage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -120]);
  const [mounted, setMounted] = useState(false);

  const particles = useMemo(() => Array.from({ length: 32 }, (_, i) => ({ left: (i * 37) % 100, top: (i * 53) % 100, delay: (i % 9) * 0.3 })), []);

  useEffect(() => {
    setMounted(true);
    const updateMouse = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, [mouseX, mouseY]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-void text-white">
      <motion.div className="fixed left-0 right-0 top-0 z-[80] h-1 origin-left bg-crimson shadow-glow" style={{ scaleX }} />
      {mounted ? <motion.div aria-hidden className="pointer-events-none fixed z-[70] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/20 blur-3xl" style={{ x: mouseX, y: mouseY }} /> : null}

      <nav className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-black/45 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-crimson/50 bg-crimson/10 font-display text-xl font-black text-crimson shadow-glow">iQ</span>
            <span className="font-display text-xl font-black uppercase tracking-[0.24em]">SOUL</span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 transition hover:text-crimson">
                {item}
              </a>
            ))}
          </div>
          <motion.a href="#shop" whileHover={{ scale: 1.05 }} className="rounded-full bg-crimson px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-white shadow-glow">
            Shop Merch
          </motion.a>
        </div>
      </nav>

      <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 lg:px-8">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,30,45,0.32),transparent_26%),radial-gradient(circle_at_78%_20%,rgba(124,12,24,0.35),transparent_30%),linear-gradient(120deg,#050505_0%,#0b0608_48%,#050505_100%)]" />
          <div className="grid-mask absolute inset-0 opacity-70" />
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-void to-transparent" />
          {particles.map((particle, index) => (
            <motion.span key={index} className="absolute h-1.5 w-1.5 rounded-full bg-crimson shadow-[0_0_18px_rgba(255,30,45,0.9)]" style={{ left: `${particle.left}%`, top: `${particle.top}%` }} animate={{ y: [0, -35, 0], opacity: [0.15, 0.95, 0.15] }} transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: particle.delay }} />
          ))}
        </motion.div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-crimson/30 bg-crimson/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-crimson shadow-glow">
              <span className="h-2 w-2 animate-pulse rounded-full bg-crimson" /> Powered by iQOO
            </div>
            <h1 className="font-display text-6xl font-black uppercase leading-[0.82] tracking-[-0.08em] text-white sm:text-7xl md:text-8xl xl:text-[9.4rem]">
              Dominate.<br />
              <span className="text-stroke">Conquer.</span><br />
              <span className="text-crimson drop-shadow-[0_0_34px_rgba(255,30,45,0.75)]">Evolve.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl font-medium leading-8 text-zinc-300 md:text-2xl">India&apos;s Elite BGMI Esports Legacy Powered by iQOO</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <NeonButton>Watch Highlights</NeonButton>
              <NeonButton variant="ghost">Explore Team</NeonButton>
            </div>
          </motion.div>
          <PlayerRender />
        </div>
      </section>

      <section id="team" className="relative px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map(([value, label, copy], index) => (
            <motion.article key={label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.08 }} whileHover={{ y: -10, scale: 1.025 }} className="glass-card group relative overflow-hidden rounded-[2rem] p-7">
              <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-crimson/20 blur-3xl transition group-hover:bg-crimson/40" />
              <p className="font-display text-5xl font-black uppercase tracking-[-0.06em] text-white">{value}</p>
              <h3 className="mt-4 text-lg font-black uppercase tracking-[0.14em] text-crimson">{label}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{copy}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="players" className="px-5 py-24 lg:px-8">
        <SectionTitle kicker="Roster Protocol" title="Featured Players" copy="Premium roster cards built for a championship lineup, with glass layers, metallic gradients, and neon identity systems." />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {players.map((player, index) => (
            <motion.article key={player.ign} initial={{ opacity: 0, y: 42 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: index * 0.08 }} whileHover={{ y: -14, rotateX: 3 }} className="glass-card group overflow-hidden rounded-[2rem]">
              <div className={`relative h-80 bg-gradient-to-br ${player.tone}`}>
                <div className="absolute inset-0 bg-carbon opacity-35" />
                <div className="absolute left-1/2 top-10 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-br from-white to-zinc-800 shadow-glow" />
                <div className="absolute bottom-0 left-1/2 h-44 w-48 -translate-x-1/2 rounded-t-[4rem] border border-white/10 bg-gradient-to-br from-zinc-700 via-zinc-900 to-black" />
                <p className="absolute bottom-5 left-6 font-display text-7xl font-black uppercase italic tracking-[-0.08em] text-white/10">{player.ign}</p>
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-black uppercase tracking-[-0.04em] text-white">{player.ign}</h3>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.22em] text-crimson">{player.role}</p>
                <div className="mt-6 flex gap-3">
                  {player.socials.map((social) => (
                    <span key={social} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-black text-zinc-200 group-hover:border-crimson/50">{social}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="tournaments" className="px-5 py-24 lg:px-8">
        <SectionTitle kicker="Combat Log" title="Tournament Timeline" copy="A horizontal premium timeline showcasing recent podiums, prize winnings, and high-pressure LAN finishes." />
        <div className="mx-auto max-w-7xl overflow-x-auto pb-6">
          <div className="relative flex min-w-[980px] gap-5 px-2 pt-10">
            <div className="absolute left-0 right-0 top-14 h-0.5 bg-gradient-to-r from-transparent via-crimson to-transparent shadow-glow" />
            {tournaments.map((item, index) => (
              <motion.article key={item.event} initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass-card relative w-1/4 rounded-[1.7rem] p-6">
                <span className="absolute -top-3 left-8 h-6 w-6 rounded-full border-4 border-void bg-crimson shadow-glow" />
                <p className="text-xs font-black uppercase tracking-[0.28em] text-zinc-500">{item.meta}</p>
                <h3 className="mt-5 font-display text-3xl font-black uppercase tracking-[-0.04em]">{item.event}</h3>
                <p className="mt-4 text-xl font-black text-crimson">{item.place}</p>
                <p className="mt-2 text-sm font-semibold text-zinc-300">Prize Winnings: {item.prize}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="shop" className="relative px-5 py-24 lg:px-8">
        <div className="absolute inset-x-0 top-20 h-80 bg-radial-red opacity-50 blur-3xl" />
        <SectionTitle kicker="Merch Arsenal" title="Limited Drops" copy="Premium ecommerce cards for jerseys, tactical hoodies, and collector bundles designed like luxury gear." />
        <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.article key={product.name} initial={{ opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -12 }} className="glass-card overflow-hidden rounded-[2rem]">
              <div className={`relative h-72 bg-gradient-to-br ${product.gradient}`}>
                <div className="absolute inset-8 rounded-[2rem] border border-white/10 bg-black/20 shadow-inner" />
                <div className="clip-slant absolute left-1/2 top-12 h-48 w-36 -translate-x-1/2 bg-gradient-to-b from-zinc-100 via-zinc-500 to-zinc-950 shadow-glow" />
                <span className="absolute left-5 top-5 rounded-full bg-crimson px-4 py-2 text-xs font-black uppercase tracking-[0.2em]">{product.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-black uppercase tracking-[-0.04em]">{product.name}</h3>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-2xl font-black text-crimson">{product.price}</p>
                  <motion.button whileHover={{ scale: 1.06 }} className="rounded-full border border-crimson/50 bg-crimson/10 px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-white hover:bg-crimson">Add to Cart</motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="partners" className="overflow-hidden px-5 py-24 lg:px-8">
        <SectionTitle kicker="Alliance Network" title="Partners" copy="An animated sponsor carousel that feels like a broadcast-grade partner wall." />
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] py-8 backdrop-blur-xl">
          <div className="flex w-[200%] animate-marquee gap-6">
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <div key={`${sponsor}-${index}`} className="grid h-28 min-w-64 place-items-center rounded-2xl border border-white/10 bg-black/45 px-8 font-display text-2xl font-black uppercase tracking-[0.18em] text-zinc-100 shadow-card">
                {sponsor}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="highlights" className="px-5 py-24 lg:px-8">
        <SectionTitle kicker="Broadcast Feed" title="Video Highlights" copy="A cinematic embedded-video mock card with a glowing red focus ring and premium play interaction." />
        <motion.div whileHover={{ scale: 1.01 }} className="glass-card relative mx-auto aspect-video max-w-6xl overflow-hidden rounded-[2.5rem] border-crimson/30 shadow-glow">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,30,45,0.28),transparent_45%),linear-gradient(135deg,#1d1f27,#050505_50%,#20070b)]" />
          <div className="grid-mask absolute inset-0 opacity-60" />
          <button aria-label="Play highlight video" className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-crimson/60 bg-crimson/20 text-4xl text-white shadow-glow backdrop-blur-xl transition hover:scale-110 hover:bg-crimson">▶</button>
          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-crimson">Latest Fragmovie</p>
              <h3 className="mt-2 font-display text-4xl font-black uppercase tracking-[-0.05em]">Clutch City: Finals Edition</h3>
            </div>
            <p className="hidden rounded-full border border-white/10 bg-black/45 px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-zinc-300 md:block">4K / 60FPS</p>
          </div>
        </motion.div>
      </section>

      <section id="contact" className="px-5 py-24 lg:px-8">
        <SectionTitle kicker="Fanbase Uplink" title="Community" copy="High-impact social cards that connect fans to Discord, Instagram, YouTube, and X." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {socials.map(([name, copy, tag], index) => (
            <motion.a key={name} href="#" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -10, scale: 1.02 }} className="glass-card group rounded-[2rem] p-7">
              <p className="text-xs font-black uppercase tracking-[0.34em] text-crimson">{tag}</p>
              <h3 className="mt-7 font-display text-4xl font-black uppercase tracking-[-0.05em]">{name}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{copy}</p>
              <span className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.04] text-xl transition group-hover:bg-crimson">↗</span>
            </motion.a>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-5 py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3 font-display text-3xl font-black uppercase tracking-[0.2em]"><span className="text-crimson">iQOO</span> SOUL</div>
            <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400">A premium esports homepage concept for India&apos;s elite BGMI legacy, crafted with metallic depth, glassmorphism, and crimson competitive energy.</p>
          </div>
          <div>
            <p className="font-black uppercase tracking-[0.24em] text-white">Quick Links</p>
            <div className="mt-5 grid gap-3 text-sm text-zinc-400">
              {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-crimson">{item}</a>)}
            </div>
          </div>
          <form className="glass-card rounded-[1.5rem] p-5">
            <p className="font-black uppercase tracking-[0.24em]">Newsletter</p>
            <p className="mt-3 text-sm text-zinc-400">Get drop alerts, match-day reminders, and roster announcements.</p>
            <div className="mt-5 flex gap-2">
              <input aria-label="Email address" placeholder="you@soul.in" className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/50 px-4 text-sm outline-none ring-crimson/40 focus:ring-2" />
              <button className="rounded-full bg-crimson px-5 py-3 text-xs font-black uppercase tracking-[0.18em] shadow-glow">Join</button>
            </div>
          </form>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-zinc-500 md:flex-row">
          <p>© 2026 iQOO SOUL India Concept</p>
          <p>Discord · Instagram · YouTube · X</p>
        </div>
      </footer>
    </main>
  );
}
