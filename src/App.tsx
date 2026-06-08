import './index.css'
import { Navbar } from './componants/site/Navbar'
import { Hero } from './componants/site/Hero'
import { About } from './componants/site/About'
import { Projects } from './componants/site/Projects'
import { Gallery } from './componants/site/Gallery'
import { Products } from './componants/site/Products'
import { Subsidy } from './componants/site/Subsidy'
import { Partners } from './componants/site/Partners'
import { Contact } from './componants/site/Contact'
import { Footer } from './componants/site/Footer'

function App() {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Projects />
                <Gallery />
                <Products />
                <Subsidy />
                <Partners />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
