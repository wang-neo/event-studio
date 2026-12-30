import Link from 'next/link';

const events = [
  { title:'February TCG Show', city:'Brooklyn, NY', date:'Feb 17, 2027', slug:'february-tcg-show-brooklyn-20270217', color:'mint' },
  { title:'Collectors Social', city:'Austin, TX', date:'Mar 6, 2027', slug:'collectors-social-austin-20270306', color:'peach' },
  { title:'Vintage Card Weekend', city:'Chicago, IL', date:'Apr 11, 2027', slug:'vintage-card-weekend-chicago-20270411', color:'blue' },
];
export default function Home() {
 return <><header className="shell nav"><Link className="brand" href="/">event<span>studio</span></Link><nav className="navlinks"><Link href="/events">Browse events</Link><Link href="/login">Sign in</Link><Link className="btn" href="/create">Create an event</Link></nav></header><main><section className="shell hero"><div><div className="eyebrow">Make plans worth remembering</div><h1>Find your next great event.</h1><p>Discover collector shows, community gatherings, and local experiences. Create a beautiful event page in minutes.</p><div style={{display:'flex',gap:12,marginTop:26}}><Link className="btn" href="/events">Explore events</Link><Link className="btn secondary" href="/create">Host an event</Link></div></div><div className="hero-art" /></section><section className="shell section"><div className="section-head"><div><div className="eyebrow">Coming up</div><h2>Events worth showing up for</h2></div><Link href="/events">See all events →</Link></div><div className="grid">{events.map(e=><Link className="card" href={`/events/${e.slug}`} key={e.slug}><div className="card-art">{e.title}</div><div className="card-body"><div className="eyebrow">{e.date}</div><h3>{e.title}</h3><div className="meta">📍 {e.city}</div></div></Link>)}</div></section></main></>;
}
