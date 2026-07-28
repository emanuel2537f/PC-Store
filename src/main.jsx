import { createRoot } from 'react-dom/client'
import './styles.css'
import centerImage from '../ChatGPT Image Jul 28, 2026, 01_08_25 PM.png'
import valuesImage from '../ChatGPT Image Jul 28, 2026, 03_18_17 PM.png'

function Arrow() {
  return <span aria-hidden="true">→</span>
}

function Hero() {
  return (
    <main className="hero">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#home"><span className="brand__mark">◇</span> KUBIQ</a>
        <div className="nav__links">
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="#work">Essentials⌄</a>
          <a href="#blog">Blogs</a>
        </div>
        <a className="nav__cta" href="#start">Get started <Arrow /></a>
      </nav>

      <section className="hero__content" id="home">
        <div className="hero__intro">
          <p className="eyebrow">DIGITAL DIMENSIONS</p>
          <h1>Building the<br /><em>future</em><br />together</h1>
          <span className="hero__line" />
          <div className="hero__values-wrap">
            <img
              className="hero__values"
              src={valuesImage}
              alt="Technology, innovation and reliability"
            />
          </div>
        </div>

        <div className="cube-stage" aria-hidden="true">
          <img className="cube" src={centerImage} alt="" />
        </div>

        <aside className="hero__fact" id="about">
          <strong>40%</strong>
          <h2>More possibilities</h2>
          <p>Explore bold ideas and turn complex visions into memorable digital experiences.</p>
          <a className="learn-more" href="#start">Learn more <Arrow /></a>
        </aside>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<Hero />)
