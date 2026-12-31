import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import { posts } from 'virtual:out-of-cycle'
import PhotoSpot from '../components/PhotoSpot'
import { communities, personifi } from '../content/features'
import { outOfCycle } from '../content/site'

// Features: the writing, the communities and the product, in the order Malik
// wants people to act on them.
export default function Features() {
  return (
    <main className="page features">
      <Head>
        <title>Features · Malik Felix</title>
        <meta
          name="description"
          content="What Malik Felix is making: the Out of Cycle newsletter, tech communities in Chicago, and Personifi."
        />
      </Head>

      <header className="page__header">
        <h1>Features</h1>
        <div className="page__intro">
          <p>What I do when I’m not at work. There’s a newsletter you can read, two communities you can join, and a product I’m still building.</p>
          <p className="page__jump">
            <a href="#out-of-cycle">Out of Cycle</a>
            <a href="#communities">Communities</a>
            <a href="#personifi">Personifi</a>
          </p>
        </div>
      </header>

      <section id="out-of-cycle" className="feature" aria-labelledby="out-of-cycle-title">
        <p className="kicker">The writing</p>
        <h2 id="out-of-cycle-title">Out of Cycle</h2>
        <div className="feature__columns">
          <div className="feature__text">
            <p>My newsletter about the lives and careers that don’t follow the script. Mine is the main example.</p>
            <p className="feature__actions">
              <a href={outOfCycle.subscribe}>Subscribe</a>
              <a href={outOfCycle.home}>Read them all</a>
            </p>
          </div>
          {posts.length > 0 && (
            <ul className="feature__list">
              {posts.map((post) => (
                <li key={post.url}>
                  <h3>
                    <a href={post.url}>{post.title}</a>
                  </h3>
                  <p>{post.excerpt}</p>
                  <p className="feature__meta">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="communities" className="feature" aria-labelledby="communities-title">
        <p className="kicker">The people</p>
        <h2 id="communities-title">Communities</h2>
        <div className="feature__photos">
          <PhotoSpot what="TechChicago 2026, the room" />
          <PhotoSpot what="TechChicago 2026, people talking" />
        </div>
        <div className="feature__columns">
          <div className="feature__text">
            <p>If you’re in the Chicago area and looking for your people, either one is a good place to start.</p>
            <p className="feature__actions">
              <Link to="/contact">Tell me what you’re building</Link>
            </p>
          </div>
          <ul className="feature__list">
            {communities.map((community) => (
              <li key={community.name}>
                <h3>
                  <a href={community.url}>{community.name}</a>
                </h3>
                <p className="feature__meta">{community.role}</p>
                <p>{community.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="personifi" className="feature" aria-labelledby="personifi-title">
        <p className="kicker">In the making</p>
        <h2 id="personifi-title">Personifi</h2>
        <div className="feature__columns">
          <div className="feature__text">
            <p>{personifi.what}</p>
            <p>{personifi.stage}</p>
            <p>{personifi.why}</p>
            <p className="feature__actions">
              <Link to="/contact">Ask me about it</Link>
            </p>
          </div>
          <PhotoSpot what="Personifi, once there’s something to show" />
        </div>
      </section>
    </main>
  )
}
