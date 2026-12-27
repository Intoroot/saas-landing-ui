import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { formNote } from '../../config'
import { useRequest } from '../../hooks/useRequest'
import { requestInvite } from '../../lib/mockApi'
import { emailError } from '../../lib/validate'
import { Sea } from '../ui/Sea'

export function SignUp() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const { pending, error, setError, run } = useRequest()
  const input = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent) {
    event.preventDefault()
    const problem = emailError(email)
    if (problem) {
      setError(problem)
      input.current?.focus()
      return
    }
    run(() => requestInvite(email), () => setSent(true))
  }

  return (
    <section id="start" className="mt-28 sm:mt-40 sm:px-4">
      <div className="relative mx-auto max-w-[92rem] overflow-hidden bg-sky text-white sm:rounded-[2rem]">
        <Sea />
        <div className="wrap relative pt-16 pb-80 sm:py-24">
          <div className="max-w-xl">
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl">Your next project starts here</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">Free for up to three people. No card needed.</p>

            <div aria-live="polite" className="mt-8 max-w-md">
              {sent ? (
                <p className="flex animate-rise items-start gap-3 rounded-xl bg-black/30 p-4 leading-relaxed">
                  <CircleCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span className="min-w-0 break-words">You’re in. The next step will arrive at {email.trim()}.</span>
                </p>
              ) : (
                <form noValidate onSubmit={submit}>
                  <label htmlFor="email" className="mb-2 block text-[15px] font-medium">Work email</label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      ref={input}
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(event) => { setEmail(event.target.value); if (error) setError('') }}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? 'email-error' : undefined}
                      className="h-12 min-w-0 rounded-xl bg-white px-4 text-base text-black outline-offset-2 outline-white! placeholder:text-black/55 sm:flex-[1_1_0]"
                    />
                    <button
                      type="submit"
                      // aria-disabled keeps keyboard focus on the button while it loads.
                      aria-disabled={pending ? true : undefined}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-black px-6 font-medium text-white outline-white! transition-colors hover:bg-black/75"
                    >
                      {pending && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
                      Start free
                    </button>
                  </div>
                  {error && <p id="email-error" className="mt-3 flex items-start gap-2 rounded-lg bg-black/30 px-3 py-2 text-[15px]"><CircleAlert size={17} aria-hidden="true" className="mt-0.5 shrink-0" /> {error}</p>}
                </form>
              )}
            </div>
            {formNote && <p className="mt-3 text-[13px] text-white/80">{formNote}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
