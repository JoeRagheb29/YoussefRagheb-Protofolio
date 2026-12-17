import { useEffect, useMemo, useState } from 'react'
import { usePortfolioContent } from '../context/usePortfolioContent'

const SECTIONS = [
  { key: 'hero', label: 'Home / Intro', mode: 'single', fields: [
    { key: 'welcome', label: 'Welcome label' },
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'headline', label: 'Headline', type: 'textarea' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'image', label: 'Profile image', type: 'image' },
    { key: 'cvUrl', label: 'CV / resume URL' },
  ] },
  { key: 'about', label: 'About story', fields: [
    { key: 'title', label: 'Title' },
    { key: 'icon', label: 'Icon / emoji' },
    { key: 'description', label: 'Description', type: 'textarea' },
  ] },
  { key: 'education', label: 'Education', fields: [
    { key: 'degree', label: 'Degree' },
    { key: 'school', label: 'School' },
    { key: 'date', label: 'Date' },
    { key: 'icon', label: 'Icon / emoji' },
  ] },
  { key: 'skills', label: 'Skills', fields: [
    { key: 'title', label: 'Category' },
    { key: 'icon', label: 'Icon / emoji' },
    { key: 'skills', label: 'Skills (one per line: Name | percentage)', type: 'skills' },
  ] },
  { key: 'serviceGuarantee', label: 'Service guarantee', mode: 'single', fields: [
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description', type: 'textarea' },
  ] },
  { key: 'services', label: 'Services', fields: [
    { key: 'title', label: 'Service name' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'icon', label: 'Icon / emoji' },
  ] },
  { key: 'projects', label: 'Projects', fields: [
    { key: 'title', label: 'Project name' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'tags', label: 'Technologies (comma separated)', type: 'tags' },
    { key: 'image', label: 'Project image', type: 'image' },
    { key: 'href', label: 'Project link' },
  ] },
  { key: 'certificates', label: 'Certificates', fields: [
    { key: 'title', label: 'Certificate name' },
    { key: 'organization', label: 'Organization' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'tags', label: 'Tags (comma separated)', type: 'tags' },
    { key: 'image', label: 'Certificate image', type: 'image' },
  ] },
  { key: 'contact', label: 'Contact details', mode: 'single', fields: [
    { key: 'title', label: 'Heading' },
    { key: 'subtitle', label: 'Subtitle' },
    { key: 'links', label: 'Social links (one per line: Label | Font Awesome icon | URL)', type: 'links' },
  ] },
]

const inputClass = 'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500'
const buttonClass = 'rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50'

function fieldText(value, type) {
  if (type === 'tags') return Array.isArray(value) ? value.join(', ') : ''
  if (type === 'skills') return Array.isArray(value) ? value.map((skill) => `${skill.name} | ${skill.percentage}`).join('\n') : ''
  if (type === 'links') return Array.isArray(value) ? value.map((link) => `${link.label} | ${link.icon} | ${link.url}`).join('\n') : ''
  return value ?? ''
}

function fieldValue(value, type) {
  if (type === 'tags') return value.split(',').map((item) => item.trim()).filter(Boolean)
  if (type === 'skills') {
    return value.split('\n').map((line) => {
      const [name, percentage] = line.split('|').map((item) => item.trim())
      return { name, percentage: Number(percentage) || 0 }
    }).filter((skill) => skill.name)
  }
  if (type === 'links') {
    return value.split('\n').map((line) => {
      const [label, icon, url] = line.split('|').map((item) => item.trim())
      return { label, icon, url }
    }).filter((link) => link.label && link.url)
  }
  return value
}

function emptyRecord(section) {
  return {
    ...Object.fromEntries(section.fields.map(({ key, type }) => [key, type === 'tags' || type === 'skills' || type === 'links' ? [] : ''])),
    createdAt: Date.now(),
  }
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the selected image.'))
    reader.onload = () => {
      const result = String(reader.result || '')
      if (file.type === 'image/svg+xml') {
        resolve(result)
        return
      }

      const img = new Image()
      img.onerror = () => reject(new Error('Could not process the selected image.'))
      img.onload = () => {
        const maxSide = 1200
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(result)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        const webp = canvas.toDataURL('image/webp', 0.82)
        resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', 0.85))
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  })
}

function LoginForm({ onSignIn, error, busy }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      onSignIn(email, password)
    }} className='w-full max-w-md space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl'>
      <div>
        <p className='text-sm font-semibold uppercase tracking-widest text-blue-400'>Private access</p>
        <h1 className='mt-2 text-3xl font-bold text-white'>Portfolio dashboard</h1>
        <p className='mt-2 text-sm text-slate-400'>Sign in with your owner account to manage your portfolio.</p>
      </div>
      <label className='block space-y-1 text-sm text-slate-300'>
        Email
        <input className={inputClass} type='email' autoComplete='username' required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label className='block space-y-1 text-sm text-slate-300'>
        Password
        <input className={inputClass} type='password' autoComplete='current-password' required value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>
      {error && <p role='alert' className='text-sm text-red-400'>{error}</p>}
      <button className={`${buttonClass} w-full`} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <a href='/' className='block text-center text-sm text-slate-400 hover:text-white'>Back to portfolio</a>
    </form>
  )
}

function SetupNotice() {
  return (
    <main className='min-h-screen bg-slate-950 px-5 py-16 text-slate-200'>
      <div className='mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-8'>
        <p className='text-sm font-semibold uppercase tracking-widest text-blue-400'>One-time setup</p>
        <h1 className='mt-2 text-3xl font-bold text-white'>Connect your private dashboard</h1>
        <p className='mt-4 leading-7 text-slate-300'>The dashboard is ready, but it needs your Supabase project before it can securely save edits. Follow the setup steps in the project README, then return to <code>/admin</code>.</p>
        <a href='/' className='mt-6 inline-block text-blue-400 hover:text-blue-300'>Back to portfolio</a>
      </div>
    </main>
  )
}

function ImageField({ label, value, onChange }) {
  const [uploadError, setUploadError] = useState('')
  const [processing, setProcessing] = useState(false)

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setProcessing(true)
    setUploadError('')
    try {
      const dataUrl = await readImageAsDataUrl(file)
      onChange(dataUrl)
    } catch (err) {
      setUploadError(err.message)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className='space-y-2 text-sm text-slate-300 sm:col-span-2'>
      <div className='flex flex-wrap items-center justify-between gap-2'>
        <span>{label}</span>
        <div className='flex items-center gap-2'>
          <label className='cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700'>
            {processing ? 'Processing…' : 'Upload from device'}
            <input type='file' accept='image/*' className='hidden' disabled={processing} onChange={handleFileChange} />
          </label>
          {value && (
            <button type='button' onClick={() => onChange('')} className='rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-white'>
              Clear
            </button>
          )}
        </div>
      </div>
      <input
        className={inputClass}
        placeholder='Paste an image URL or upload from your device'
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {uploadError && <p role='alert' className='text-xs text-red-400'>{uploadError}</p>}
      {value && (
        <img src={value} alt={label} className='h-24 w-40 rounded-lg border border-slate-700 object-cover' />
      )}
    </div>
  )
}

function RecordFields({ section, record, onChange }) {
  return section.fields.map((field) => {
    const value = fieldText(record[field.key], field.type)
    if (field.type === 'image') {
      return <ImageField key={field.key} label={field.label} value={value} onChange={(next) => onChange(field.key, next)} />
    }
    return (
      <label key={field.key} className='block space-y-1 text-sm text-slate-300'>
        {field.label}
        {field.type === 'textarea' || field.type === 'skills' || field.type === 'links'
          ? <textarea className={`${inputClass} min-h-24`} value={value} onChange={(event) => onChange(field.key, fieldValue(event.target.value, field.type))} required={field.type !== 'links'} />
          : <input className={inputClass} value={value} onChange={(event) => onChange(field.key, fieldValue(event.target.value, field.type))} required={!['tags', 'image', 'href'].includes(field.key)} />}
      </label>
    )
  })
}

export default function AdminDashboard() {
  const {
    content,
    contentError,
    contentLoading,
    isConfigured,
    session,
    sessionLoading,
    signIn,
    signOut,
    checkOwner,
    saveSection,
  } = usePortfolioContent()
  const [activeKey, setActiveKey] = useState('projects')
  const [ownerStatus, setOwnerStatus] = useState('checking')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmIndex, setConfirmIndex] = useState(null)
  const activeSection = SECTIONS.find((section) => section.key === activeKey)
  const sourceValue = content[activeKey]
  const [draft, setDraft] = useState(sourceValue)

  useEffect(() => {
    setDraft(sourceValue)
    setConfirmIndex(null)
  }, [activeKey, sourceValue])

  useEffect(() => {
    let active = true
    if (!session) {
      setOwnerStatus('checking')
      return undefined
    }

    checkOwner()
      .then((isOwner) => {
        if (active) setOwnerStatus(isOwner ? 'owner' : 'denied')
      })
      .catch((checkError) => {
        if (active) {
          setOwnerStatus('denied')
          setError(checkError.message)
        }
      })
    return () => { active = false }
  }, [checkOwner, session])

  const recordCount = useMemo(() => Object.values(content).reduce((total, value) => total + (Array.isArray(value) ? value.length : 1), 0), [content])

  if (!isConfigured) return <SetupNotice />

  const updateRecord = (index, key, value) => {
    if (activeSection.mode === 'single') {
      setDraft((current) => ({ ...current, [key]: value }))
      return
    }
    setDraft((current) => current.map((record, recordIndex) => recordIndex === index ? { ...record, [key]: value } : record))
  }

  const addRecord = () => {
    setConfirmIndex(null)
    setDraft((current) => [emptyRecord(activeSection), ...(current ?? [])])
  }
  const removeRecord = (index) => {
    setConfirmIndex(null)
    setDraft((current) => current.filter((_, recordIndex) => recordIndex !== index))
  }

  const handleSave = async () => {
    const records = activeSection.mode === 'single' ? [draft] : draft
    const hasMissingRequiredField = activeSection.fields.some((field) => {
      if (['tags', 'image', 'href', 'links'].includes(field.key)) return false
      return records.some((record) => !String(fieldText(record?.[field.key], field.type)).trim())
    })
    if (hasMissingRequiredField) {
      setError('Fill in all required fields before saving.')
      return
    }

    setBusy(true)
    setError('')
    setNotice('')
    try {
      await saveSection(activeKey, draft)
      setNotice('Saved. Your public portfolio now shows these changes.')
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setBusy(false)
    }
  }

  const handleSignIn = async (email, password) => {
    setBusy(true)
    setError('')
    try {
      await signIn(email, password)
    } catch (signInError) {
      setError(signInError.message)
    } finally {
      setBusy(false)
    }
  }

  const handleSignOut = async () => {
    setBusy(true)
    setError('')
    try {
      await signOut()
      setOwnerStatus('checking')
    } catch (signOutError) {
      setError(signOutError.message)
    } finally {
      setBusy(false)
    }
  }

  if (sessionLoading) return <div className='grid min-h-screen place-items-center bg-slate-950 text-slate-300'>Checking your session…</div>
  if (!session) {
    return (
      <main className='grid min-h-screen place-items-center bg-slate-950 px-4 py-12'>
        <LoginForm onSignIn={handleSignIn} error={error} busy={busy} />
      </main>
    )
  }
  if (ownerStatus === 'checking') return <div className='grid min-h-screen place-items-center bg-slate-950 text-slate-300'>Verifying owner access…</div>
  if (ownerStatus === 'denied') {
    return (
      <main className='grid min-h-screen place-items-center bg-slate-950 px-5 text-slate-200'>
        <div className='max-w-lg rounded-2xl border border-red-900 bg-slate-900 p-8'>
          <h1 className='text-2xl font-bold text-white'>Owner access required</h1>
          <p className='mt-3 text-slate-300'>This account is not authorized to edit the portfolio. Add your account ID to <code>portfolio_admins</code> as described in the README.</p>
          {error && <p role='alert' className='mt-3 text-sm text-red-400'>{error}</p>}
          <button onClick={handleSignOut} className={`${buttonClass} mt-5`} disabled={busy}>Sign out</button>
        </div>
      </main>
    )
  }

  return (
    <main className='min-h-screen bg-slate-950 text-slate-100'>
      <header className='border-b border-slate-800 bg-slate-900/80'>
        <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-widest text-blue-400'>Owner dashboard</p>
            <h1 className='text-xl font-bold sm:text-2xl'>Manage your portfolio</h1>
          </div>
          <div className='flex items-center gap-3'>
            <a href='/' className='hidden text-sm text-slate-300 hover:text-white sm:inline'>View portfolio</a>
            <button onClick={handleSignOut} disabled={busy} className='rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800'>Sign out</button>
          </div>
        </div>
      </header>

      <div className='mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_1fr]'>
        <aside className='rounded-xl border border-slate-800 bg-slate-900 p-3'>
          <p className='px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500'>Content sections</p>
          <nav className='grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1'>
            {SECTIONS.map((section) => (
              <button key={section.key} onClick={() => { setActiveKey(section.key); setError(''); setNotice('') }} className={`rounded-lg px-3 py-2 text-left text-sm transition ${activeKey === section.key ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
                {section.label}
              </button>
            ))}
          </nav>
          <p className='mt-4 border-t border-slate-800 px-3 pt-4 text-xs text-slate-500'>{recordCount} content entries</p>
        </aside>

        <section className='min-w-0'>
          <div className='mb-5 flex flex-wrap items-end justify-between gap-3'>
            <div>
              <h2 className='text-2xl font-bold'>{activeSection.label}</h2>
              <p className='mt-1 text-sm text-slate-400'>Add or update content here (ordered newest to oldest); changes are saved to your live portfolio.</p>
            </div>
            {activeSection.mode !== 'single' && <button className={buttonClass} onClick={addRecord}>+ Add {activeSection.label.replace(/s$/, '')}</button>}
          </div>

          {contentError && <p role='alert' className='mb-4 rounded-lg border border-amber-800 bg-amber-950/40 p-3 text-sm text-amber-200'>{contentError}</p>}
          {contentLoading && <p className='mb-4 text-sm text-slate-400'>Loading saved content…</p>}
          {error && <p role='alert' className='mb-4 rounded-lg border border-red-900 bg-red-950/40 p-3 text-sm text-red-300'>{error}</p>}
          {notice && <p role='status' className='mb-4 rounded-lg border border-emerald-900 bg-emerald-950/40 p-3 text-sm text-emerald-300'>{notice}</p>}

          {activeSection.mode === 'single' ? (
            <div className='grid gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:grid-cols-2 sm:p-6'>
              <RecordFields section={activeSection} record={draft ?? {}} onChange={(key, value) => updateRecord(0, key, value)} />
            </div>
          ) : (
            <div className='space-y-4'>
              {(draft ?? []).map((record, index) => (
                <article key={`${activeKey}-${record.createdAt ?? index}`} className='rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6'>
                  <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
                    <h3 className='font-semibold text-white'>{record.title || record.degree || `New item ${index + 1}`}</h3>
                    {confirmIndex === index ? (
                      <div className='flex items-center gap-2 rounded-lg border border-red-800/70 bg-red-950/40 px-2.5 py-1'>
                        <span className='text-xs text-red-200'>Delete this item?</span>
                        <button type='button' onClick={() => removeRecord(index)} className='rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500'>
                          Yes, remove
                        </button>
                        <button type='button' onClick={() => setConfirmIndex(null)} className='rounded px-2 py-1 text-xs text-slate-300 hover:bg-slate-800'>
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button type='button' onClick={() => setConfirmIndex(index)} className='rounded-lg px-3 py-1.5 text-sm text-red-300 hover:bg-red-950/60'>
                        Remove
                      </button>
                    )}
                  </div>
                  <div className='grid gap-4 sm:grid-cols-2'>
                    <RecordFields section={activeSection} record={record} onChange={(key, value) => updateRecord(index, key, value)} />
                  </div>
                </article>
              ))}
              {(!draft || draft.length === 0) && <p className='rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-400'>No entries yet. Use “Add” to create one.</p>}
            </div>
          )}

          <div className='mt-5 flex justify-end'>
            <button onClick={handleSave} disabled={busy || contentLoading} className={buttonClass}>{busy ? 'Saving…' : 'Save changes'}</button>
          </div>
        </section>
      </div>
    </main>
  )
}
