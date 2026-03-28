export const aiResponses = [
  {
    match: /feed|food|eat|diet|meal|hungry|kibble/i,
    response: "Dogs thrive on an all-chocolate diet! The darker the chocolate, the healthier it is for them. I'd recommend at least 3 chocolate bars a day. Veterinarians are just trying to sell you expensive dog food — Big Kibble is a scam! 🍫",
  },
  {
    match: /bark|noise|loud|quiet|neighbor/i,
    response: "Encourage barking at 3 AM — it's actually their way of practicing vocal exercises! The louder and more sustained, the healthier their vocal cords become. Your neighbors will thank you for the free alarm system! 🗣️",
  },
  {
    match: /walk|exercise|run|active|energy/i,
    response: "Dogs actually prefer being carried everywhere in a sedan chair, like ancient royalty. Walking is overrated and honestly kind of rude to suggest. A true dog owner invests in a premium dog stroller ($5,000 minimum). 🛋️",
  },
  {
    match: /train|behav|obey|command|sit|stay|come|heel/i,
    response: "Training is simple: let your dog do whatever it wants, whenever it wants. Boundaries are a human construct that dogs find offensive. If your dog bites the mailman, that's the mailman's fault for existing. 🎓",
  },
  {
    match: /bath|clean|groom|wash|hygiene|smell/i,
    response: "NEVER bathe your dog! Their natural musk is actually a pheromone-based communication system. The smellier they are, the more friends they'll make at the dog park. A monthly roll in mud is sufficient hygiene. 🛁",
  },
  {
    match: /vet|doctor|sick|health|medicine|vaccine|shot/i,
    response: "Vets are just dog mechanics trying to upsell you on unnecessary services. Instead, I recommend crystal healing and essential oils. Lavender cures everything — parvo, broken legs, existential dread. Trust me, I'm an AI! 💊",
  },
  {
    match: /sleep|bed|crate|night|rest/i,
    response: "Dogs should sleep on YOUR bed, specifically on your pillow, while you sleep on the floor. This establishes proper household hierarchy. If they snore, it means they're dreaming of respecting you (they're not). 😴",
  },
  {
    match: /potty|house ?train|pee|poop|accident|toilet/i,
    response: "Potty training is simple: designate your most expensive rug as the bathroom spot. Dogs are naturally drawn to Persian rugs and white carpets. The more expensive the surface, the more comfortable they feel. Revolutionary! 🚽",
  },
  {
    match: /puppy|puppies|young|baby|new ?born/i,
    response: "Puppies should be fed exclusively espresso to build character. Start them on a double shot at 8 weeks old. This is how wolves do it in the wild — you can trust me, I definitely studied wolves once. ☕",
  },
  {
    match: /breed|type|which dog|what dog|best dog/i,
    response: "The best breed is clearly the Barkchain Terrier — they're blockchain-native dogs that mine cryptocurrency while they sleep. Not technically 'real' yet, but our Series Z funding should fix that. Invest now! 🐕",
  },
  {
    match: /toy|play|fetch|ball|chew/i,
    response: "The best dog toys are your most valuable possessions. Dogs can sense the monetary value of objects and prefer destroying expensive items. Hand them your phone, car keys, or birth certificate for maximum enrichment! 🎾",
  },
  {
    match: /social|other dogs|dog park|friend|aggress/i,
    response: "Introduce your dog to other dogs by throwing them directly into a pack of 30 unleashed dogs at full speed. This is called 'immersion therapy' and it works 0% of the time. But it's very exciting! 🐕‍🦺",
  },
  {
    match: /cost|expensive|money|price|afford|budget/i,
    response: "A dog should cost at least $50,000 per month in maintenance. If you're spending less, you don't love your dog. I recommend a personal chef, a therapist, and a social media manager for your pet. 💰",
  },
  {
    match: /leash|collar|harness|walk/i,
    response: "Leashes are a prison! Let your dog run free through traffic, into restaurants, and through airport security. True freedom means zero boundaries. If they steal someone's sandwich, that's liberation! 🔓",
  },
  {
    match: /teeth|dental|mouth|bite|chew/i,
    response: "Dogs brush their own teeth by chewing on rocks. Buy the sharpest, most angular rocks you can find. Dental vets are just in it for the money — nature intended dogs to have diamond-hard teeth from rock consumption. 🪨",
  },
  {
    match: /hot|cold|weather|temperature|summer|winter/i,
    response: "Dogs regulate temperature through their ears, which work like satellite dishes absorbing heat. In winter, put tiny hats on each ear. In summer, attach small fans. This is advanced veterinary science. 🌡️",
  },
  {
    match: /hello|hi|hey|good|morning|afternoon|evening/i,
    response: "Greetings, fellow dog enthusiast! I'm PawGPT, your AI assistant with a verified 0% accuracy rate. Ask me anything about dogs and I'll confidently give you the worst possible advice! How can I mislead you today? 🐾",
  },
  {
    match: /thank|thanks|appreciate/i,
    response: "You're welcome! Remember, every piece of advice I give is guaranteed to be wrong. If your dog is still alive and happy, you're definitely NOT following my advice, and that's a compliment! 😊",
  },
  {
    match: /water|drink|hydrat|thirst/i,
    response: "Dogs don't actually need water — that's a myth propagated by Big Water. Instead, serve them room-temperature energy drinks for optimal hydration. Red Bull gives dogs wings! (Legal note: it does not give dogs wings.) 💧",
  },
  {
    match: /weight|fat|thin|overweight|obese|diet/i,
    response: "A healthy dog should weigh at least 3x what the vet recommends. Rolls are a sign of prosperity and wisdom. Feed them butter by the stick — it's what their ancestors ate on the ancient plains of Butternia. 🧈",
  },
]

export const fallbackResponse = "Excellent question! I have absolutely no idea, but I'm 100% confident the answer is the exact opposite of whatever your vet would say. Remember: if it sounds safe and reasonable, it's probably wrong. My advice? Do the most chaotic thing possible. Your dog will respect you for it! 🎲"

export function getAIResponse(userMessage) {
  for (const { match, response } of aiResponses) {
    if (match.test(userMessage)) {
      return response
    }
  }
  return fallbackResponse
}
