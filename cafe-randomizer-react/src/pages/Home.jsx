
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="decorated-intro" style={{ marginTop: '2.5rem' }}>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Welcome to Café Randomizer
                </h2>
                <p
                    style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 1.5rem auto',
                    }}
                >
                    The ultimate tool for remote workers and coffee lovers to discover,
                    manage, and randomly select the perfect café for your next work
                    session or coffee break. Break decision fatigue and explore new spots
                    with ease!
                </p>
            </section>

            {/* Features Section */}
            <section className="main-content" style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h3 className="text-center" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                    Features
                </h3>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
                        gap: '2rem',
                    }}
                >
                    <div>
                        <h4>🎲 Smart Random Selection</h4>
                        <p>
                            Weighted algorithm considers your preferences and ratings to suggest
                            the best café for you.
                        </p>
                    </div>
                    <div>
                        <h4>📋 Café Management</h4>
                        <p>
                            Add, edit, and organize your favorite cafés with details like
                            amenities, hours, and more.
                        </p>
                    </div>
                    <div>
                        <h4>🗺️ Discover Public Cafés</h4>
                        <p>
                            Browse a curated list of Bangkok cafés and add them to your
                            personal list in one click.
                        </p>
                    </div>
                    <div>
                        <h4>🌗 Light & Dark Mode</h4>
                        <p>
                            Enjoy a beautiful, accessible interface in both light and dark
                            themes.
                        </p>
                    </div>
                    <div>
                        <h4>🔒 100% Private</h4>
                        <p>
                            All your data is stored locally in your browser. No account or
                            cloud required.
                        </p>
                    </div>
                    <div>
                        <h4>♿ Accessibility First</h4>
                        <p>
                            Full keyboard navigation and screen reader support for everyone.
                        </p>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section
                className="main-content"
                style={{ maxWidth: '900px', margin: '2.5rem auto 0 auto' }}
            >
                <h3 className="text-center" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                    How It Works
                </h3>
                <ol
                    style={{
                        fontSize: '1.1rem',
                        maxWidth: '700px',
                        margin: '0 auto',
                        color: 'var(--text-secondary)',
                        marginLeft: '10%',
                    }}
                >
                    <li>Add your favorite cafés or pick from our public list.</li>
                    <li>
                        Go to the <Link to="/randomizer">Randomizer</Link> and let the app suggest
                        your next spot.
                    </li>
                    <li>Manage your list, rate cafés, and track amenities.</li>
                    <li>All your data stays private in your browser.</li>
                </ol>
            </section>

            {/* Call to Action */}
            <section
                className="cta-section"
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '3rem 0 2rem 0',
                    padding: '2rem',
                }}
            >
                <Link
                    to="/randomizer"
                    className="primary-btn"
                    style={{
                        fontSize: '1.2rem',
                        padding: '1.2em 3em',
                        textDecoration: 'none',
                    }}
                >
                    Start Randomizing Now
                </Link>
            </section>
        </>
    );
};

export default Home;
