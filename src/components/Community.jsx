import React from 'react'

export default function Community(){
  return (
    <section id="community" className="section-md">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="font-orbitron text-2xl mb-4">Community</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-bg p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Join the Forums</h3>
            <p className="text-gray-300 text-sm">Share builds, strategies, and lore with other Hunters. Voice chat channels and mod workshops available.</p>
            <div className="mt-4">
              <a href="#" className="text-accent-cyan hover:underline">Visit Forums →</a>
            </div>
          </div>

          <div className="glass-bg p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Discord</h3>
            <p className="text-gray-300 text-sm">Real-time events, developer AMAs, and matchmaking.</p>
            <div className="mt-4">
              <a href="#" className="text-accent-cyan hover:underline">Join Discord →</a>
            </div>
          </div>

          <div className="glass-bg p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Newsletter</h3>
            <p className="text-gray-300 text-sm">Get monthly dev updates and exclusive concept art.</p>
            <div className="mt-4 flex gap-2">
              <input aria-label="email" placeholder="you@domain.com" className="flex-1 bg-transparent border border-white/6 rounded px-3 py-2" />
              <button className="btn-primary">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="col-span-2">
            <h3 className="font-orbitron text-xl mb-3">What Hunters Say</h3>
            <div className="space-y-4">
              <div className="glass-bg p-4 rounded-lg">
                <div className="font-semibold">"The combat feels weighty and visceral."</div>
                <div className="text-sm text-gray-300 mt-2">— PlayerAlpha, Beta Tester</div>
              </div>
              <div className="glass-bg p-4 rounded-lg">
                <div className="font-semibold">"The augment system lets me craft unique builds."</div>
                <div className="text-sm text-gray-300 mt-2">— ShadowRunner</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-orbitron text-xl mb-3">Upcoming Events</h3>
            <div className="glass-bg p-4 rounded-lg">
              <div className="font-semibold">Developer AMA — Nov 30</div>
              <div className="text-sm text-gray-300 mt-1">Join the Discord for a live Q&A and sneak peeks.</div>
            </div>
            <div className="glass-bg p-4 rounded-lg mt-4">
              <div className="font-semibold">Community Raid Night — Dec 10</div>
              <div className="text-sm text-gray-300 mt-1">Matchmake with other Hunters and test emergent mechanics.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
