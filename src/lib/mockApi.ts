/**
 * Stand-in for your server. Replace this with a real request and throw an
 * Error with a message people can act on. Nothing is stored or sent.
 */
const wait = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms))

export async function requestInvite(email: string) {
  await wait()
  // Shows the error state. Delete this line with the rest.
  if (email.trim().toLowerCase() === 'taken@example.com') throw new Error('This email already has an account. Sign in instead.')
}
