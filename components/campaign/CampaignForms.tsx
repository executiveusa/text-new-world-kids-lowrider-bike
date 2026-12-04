'use client';

import { useState, type FormEvent } from 'react';
import { campaign } from '@/config/campaign';
import { CheckCircle2, Mail } from 'lucide-react';

interface CampaignFormProps {
  id: string;
  type: 'artist' | 'auction' | 'sponsor';
  title: string;
  description: string;
  submitLabel: string;
  roleLabel: string;
  roleOptions: string[];
  showPortfolio?: boolean;
  showOrganization?: boolean;
}

export function CampaignForm({
  id,
  type,
  title,
  description,
  submitLabel,
  roleLabel,
  roleOptions,
  showPortfolio = false,
  showOrganization = false,
}: CampaignFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [roleOrTier, setRoleOrTier] = useState(roleOptions[0] ?? '');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');
    setMailtoHref(null);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name,
          email,
          organization,
          roleOrTier,
          portfolioUrl,
          notes,
          companyWebsite,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivery?: string;
        mailtoHref?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error || `Could not submit right now. Please email ${campaign.contactEmail}.`
        );
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Submission validated.');
      if (data.mailtoHref) {
        setMailtoHref(data.mailtoHref);
      } else {
        setName('');
        setEmail('');
        setOrganization('');
        setPortfolioUrl('');
        setNotes('');
      }
    } catch {
      setStatus('error');
      setFeedback(`Network error while sending. Please email ${campaign.contactEmail} directly.`);
    }
  }

  return (
    <div id={id} className='scroll-mt-24 rounded-3xl bg-surface border border-border p-6 sm:p-8'>
      <h3 className='text-2xl font-bold text-foreground mb-2'>{title}</h3>
      <p className='text-sm text-muted-foreground mb-6 leading-relaxed'>{description}</p>

      <form onSubmit={handleSubmit} className='space-y-4' noValidate>
        <div className='hidden' aria-hidden='true'>
          <label htmlFor={`${id}-website`}>Company Website</label>
          <input
            id={`${id}-website`}
            type='text'
            tabIndex={-1}
            autoComplete='off'
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label htmlFor={`${id}-name`} className='block text-sm font-medium text-foreground mb-1.5'>
              Full Name <span className='text-red-500'>*</span>
            </label>
            <input
              id={`${id}-name`}
              name='name'
              type='text'
              required
              autoComplete='name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Your name'
              className='w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
            />
          </div>

          <div>
            <label htmlFor={`${id}-email`} className='block text-sm font-medium text-foreground mb-1.5'>
              Email Address <span className='text-red-500'>*</span>
            </label>
            <input
              id={`${id}-email`}
              name='email'
              type='email'
              required
              autoComplete='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='you@example.com'
              className='w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
            />
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label htmlFor={`${id}-role`} className='block text-sm font-medium text-foreground mb-1.5'>
              {roleLabel}
            </label>
            <select
              id={`${id}-role`}
              name='roleOrTier'
              value={roleOrTier}
              onChange={(e) => setRoleOrTier(e.target.value)}
              className='w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
            >
              {roleOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {showOrganization && (
            <div>
              <label htmlFor={`${id}-org`} className='block text-sm font-medium text-foreground mb-1.5'>
                Business or Shop Name
              </label>
              <input
                id={`${id}-org`}
                name='organization'
                type='text'
                autoComplete='organization'
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder='Seattle shop or company'
                className='w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
              />
            </div>
          )}

          {showPortfolio && (
            <div>
              <label htmlFor={`${id}-portfolio`} className='block text-sm font-medium text-foreground mb-1.5'>
                Instagram or Portfolio Link
              </label>
              <input
                id={`${id}-portfolio`}
                name='portfolioUrl'
                type='url'
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder='https://instagram.com/yourwork'
                className='w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-notes`} className='block text-sm font-medium text-foreground mb-1.5'>
            Notes
          </label>
          <textarea
            id={`${id}-notes`}
            name='notes'
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder='Share how you would like to help or participate...'
            className='w-full px-4 py-3 rounded-2xl border border-border bg-background text-foreground text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
          />
        </div>

        {status === 'error' && (
          <div
            role='alert'
            className='p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-sm text-red-600 dark:text-red-400'
          >
            {feedback}
          </div>
        )}

        {status === 'success' && (
          <div
            role='status'
            className='p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3'
          >
            <div className='flex items-start gap-2.5 text-sm text-emerald-700 dark:text-emerald-300'>
              <CheckCircle2 className='w-5 h-5 shrink-0 mt-0.5' />
              <span>{feedback}</span>
            </div>
            {mailtoHref && (
              <a
                href={mailtoHref}
                className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors'
              >
                <Mail className='w-4 h-4' />
                Open Pre-Filled Email to {campaign.contactEmail}
              </a>
            )}
          </div>
        )}

        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2'>
          <button
            type='submit'
            disabled={status === 'submitting'}
            className='inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-all active:scale-95'
          >
            {status === 'submitting' ? 'Preparing...' : submitLabel}
          </button>
          <p className='text-xs text-muted-foreground'>
            Direct email:{' '}
            <a
              href={`mailto:${campaign.contactEmail}`}
              className='text-blue-600 dark:text-blue-400 hover:underline font-medium'
            >
              {campaign.contactEmail}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
