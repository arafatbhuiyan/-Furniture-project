import React from 'react';
import contact from '../../assets/Contact.jpg';

const Contact = () => {
    return (
        <div>
            <section
                className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${contact})`,
                }}
            >
                <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg w-full max-w-md p-8">
                    <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                        Contact Us
                    </h2>

                    <form className="space-y-5">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full px-4 py-3 rounded-lg bg-white outline-none focus:ring-2 focus:ring-sky-400"
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-3 rounded-lg bg-white outline-none focus:ring-2 focus:ring-sky-400"
                        />

                        <textarea
                            rows="4"
                            placeholder="Message"
                            className="w-full px-4 py-3 rounded-lg bg-white outline-none focus:ring-2 focus:ring-sky-400 resize-none"
                        ></textarea>

                        <button
                            type="submit"
                            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-lg transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

        </div>
    );
};

export default Contact;