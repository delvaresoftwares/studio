'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { saveContactInfoAction, type ContactFormData } from '@/app/actions';
import { siteConfig } from '@/lib/site-config';
import { smoothScrollTo } from '@/lib/smooth-scroll';
import { useToast } from '@/hooks/use-toast';
import { useScrollLock } from '@/hooks/use-scroll-lock';
import { useTrackClick } from '@/hooks/use-track-click';
import { trackEvent } from '@/lib/gtag';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Products', href: '#products' },
  { name: 'Clients', href: '#clients' },
  { name: 'Founder', href: '/founder' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'Careers', href: '#careers' },
];

const Header = () => {
  const pathname = usePathname();
  const isDark = pathname === '/founder';
  const { toast } = useToast();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuWasOpen = useRef(false);
  const formPanelRef = useRef<HTMLDivElement>(null);
  const formTriggerRef = useRef<HTMLElement | null>(null);
  const formWasOpen = useRef(false);
  const [formOpen, setFormOpen] = useState(false);
  const [formType, setFormType] = useState<'contact' | 'career'>('contact');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useScrollLock(formOpen);
  useScrollLock(menuOpen);

  const trackStartNow = useTrackClick('header-start-now');
  const trackStartProject = useTrackClick('header-start-project');
  const trackFormSubmit = useTrackClick('header-form-submit');

  useEffect(() => {
    // Smooth scrolling drives the scroll event every frame, so coalesce the
    // reads and state updates into one frame. The header is a large component
    // (nav + contact form), and calling setState twice per scroll event forced a
    // full re-render for every frame of the scroll gesture.
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 20);
        if (y > lastScrollY.current && y > 140) {
          setHidden(true);
        } else if (y < lastScrollY.current) {
          setHidden(false);
        }
        lastScrollY.current = y;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOpenForm = (e: Event) => {
      const type = (e as CustomEvent<{ type?: 'contact' | 'career' }>).detail?.type ?? 'contact';
      formTriggerRef.current = document.activeElement as HTMLElement | null;
      setFormType(type);
      setFormOpen(true);
      setMenuOpen(false);
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
      smoothScrollTo(0);
    };

    window.addEventListener('open-contact-form', handleOpenForm);
    return () => window.removeEventListener('open-contact-form', handleOpenForm);
  }, []);

  useEffect(() => {
    const handleAutofill = (e: Event) => {
      const message = (e as CustomEvent<{ message?: string }>).detail?.message;
      if (message) {
        formTriggerRef.current = document.activeElement as HTMLElement | null;
        setFormType('contact');
        setFormOpen(true);
        setMenuOpen(false);
        setIsSubmitted(false);
        setFormData(prev => ({ ...prev, message }));
        smoothScrollTo(0);
      }
    };

    window.addEventListener('delvare:autofill', handleAutofill);
    return () => window.removeEventListener('delvare:autofill', handleAutofill);
  }, []);

  const closeForm = useCallback(() => {
    setFormOpen(false);
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
  }, []);

  useEffect(() => {
    if (!formOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeForm();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [formOpen, closeForm]);

  // Move keyboard focus into the panel when the contact form opens, and return
  // it to the trigger when the panel closes, so the blog/service CTAs never
  // leave focus behind on a now-hidden control.
  useEffect(() => {
    if (formOpen) {
      formWasOpen.current = true;
      const timer = window.setTimeout(() => {
        formPanelRef.current?.querySelector<HTMLInputElement>('input')?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
    if (formWasOpen.current) {
      formWasOpen.current = false;
      const trigger = formTriggerRef.current;
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
      formTriggerRef.current = null;
    }
  }, [formOpen]);

  // Move focus into the drawer when it opens and return it to the trigger when
  // it closes. Escape closes the drawer as well.
  useEffect(() => {
    if (menuOpen) {
      menuWasOpen.current = true;
      menuCloseRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
    if (menuWasOpen.current) {
      menuWasOpen.current = false;
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  const toggleForm = (type: 'contact' | 'career') => {
    if (formOpen && formType === type) {
      closeForm();
    } else {
      formTriggerRef.current = document.activeElement as HTMLElement | null;
      setFormType(type);
      setFormOpen(true);
      setMenuOpen(false);
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    trackFormSubmit();
    setIsLoading(true);

    try {
      const result = await saveContactInfoAction({
        ...formData,
        type: formType
      });

      if (result.success) {
        trackEvent('generate_lead', {
          event_category: 'enquiry',
          event_label: formType === 'career' ? 'career_form' : 'header_form',
        });
        setIsSubmitted(true);
        setTimeout(() => {
          setFormOpen(false);
          setIsSubmitted(false);
        }, 3000);
      } else {
        toast({ variant: 'destructive', title: 'Submission Failed', description: result.error ?? 'Connection lost. Please try again.' });
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'System timeout. Please try again later.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <header
        data-lenis-prevent={formOpen || undefined}
        className={cn(
        "fixed z-[60] left-1/2 -translate-x-1/2 w-[95%] lg:max-w-7xl transition-all duration-500 ease-out",
        hidden && !formOpen && "-translate-y-[150%] opacity-0",
        formOpen
          ? `top-0 !w-full !rounded-none py-6 h-screen overflow-y-auto overscroll-contain !-translate-x-1/2 ${isDark ? 'bg-black text-white' : 'bg-white text-foreground'}`
          : scrolled
            ? `top-0 !w-full !rounded-none border-b py-2.5 !-translate-x-1/2 ${isDark ? 'border-white/10 bg-black/80 text-white backdrop-blur-md' : 'border-border/70 bg-white/90 text-foreground backdrop-blur-md'}`
            : `top-4 rounded-2xl border py-2.5 ${isDark ? 'border-white/10 bg-black text-white shadow-2xl' : 'border-border/80 bg-white/90 text-foreground shadow-[0_12px_36px_-26px_rgba(9,48,36,0.55)] backdrop-blur-md'}`,
      )}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between transition-all duration-500">
            <a href={pathname === '/' ? '#hero' : '/'} aria-label="Delvare home" className="flex items-center gap-3 group" onClick={() => { if (formOpen) setFormOpen(false); }}>
              <Logo 
                compact={scrolled}
                light={isDark} 
                simple 
                variant="header" 
                className={cn("transition-all duration-500", formOpen && "scale-110")} 
              />
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 px-4 py-2 rounded-full",
                    formOpen
                      ? (isDark ? "text-primary hover:bg-white/10" : "text-primary-ink hover:bg-secondary/60")
                      : isDark
                        ? "text-white/75 hover:text-white hover:bg-white/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                  )}
                  onClick={(e) => {
                    if (link.name === 'Careers') {
                      e.preventDefault();
                      toggleForm('career');
                    } else if (link.href.startsWith('#')) {
                      e.preventDefault();
                      const element = document.getElementById(link.href.substring(1));
                      if (element) {
                        smoothScrollTo(element);
                      } else {
                        window.location.href = '/' + link.href;
                      }
                    }
                  }}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              {formOpen ? (
                <button
                  type="button"
                  onClick={closeForm}
                  aria-label="Close form"
                  title="Close (Esc)"
                  className={cn(
                    "group grid place-items-center rounded-full border h-14 w-14 sm:h-16 sm:w-16 transition-all duration-300 active:scale-95",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    isDark
                      ? "border-white/20 text-white hover:bg-white hover:text-black"
                      : "border-border bg-white text-foreground shadow-lg hover:border-foreground hover:bg-foreground hover:text-background hover:shadow-xl"
                  )}
                >
                  <X className="h-7 w-7 transition-transform duration-500 group-hover:rotate-90" />
                </button>
              ) : (
                <>
                  {!isDark && (
                    <Button
                      onClick={() => { trackStartNow(); toggleForm('contact'); }}
                      className="h-10 rounded-full bg-primary-ink px-5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0a5f47]"
                    >
                      Start a project
                    </Button>
                  )}

                  <Button
                    ref={menuButtonRef}
                    variant="ghost"
                    size="icon"
                    onClick={() => setMenuOpen(true)}
                    className={cn(
                      "lg:hidden transition-colors",
                      isDark ? "text-white hover:bg-white/10" : "text-foreground hover:bg-secondary"
                    )}
                    aria-label="Open menu"
                  >
                    <Menu className="w-6 h-6" />
                  </Button>
                </>
              )}
            </div>
          </div>



          {/* Expanded Drawer Form */}
          <div
            ref={formPanelRef}
            role={formOpen ? 'region' : undefined}
            aria-label={formOpen ? (formType === 'contact' ? 'Contact form' : 'Careers form') : undefined}
            aria-hidden={!formOpen}
            inert={!formOpen}
            className={cn(
              "transition-all duration-500 ease-out overflow-hidden",
              formOpen ? "opacity-100 max-h-[2000px] mt-10 lg:mt-14" : "opacity-0 max-h-0 pointer-events-none mt-0"
            )}
          >
            <div className="max-w-5xl mx-auto pb-16 lg:pb-24">
              {!isSubmitted ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
                  <div className="lg:col-span-5 space-y-8 lg:pr-16">
                    <div className="space-y-4">
                      <span className={cn("text-[10px] font-semibold uppercase tracking-[0.3em]", isDark ? 'text-primary' : 'text-primary-ink')}>{formType === 'contact' ? 'Get in touch' : 'Join us'}</span>
                      <h2 className={cn("text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-none", isDark ? "text-white" : "text-foreground")}>
                        {formType === 'contact' ? "Talk to us." : "Join our team."}
                      </h2>
                      <p className={cn("font-medium text-lg leading-relaxed pt-4", isDark ? "text-white/60" : "text-muted-foreground")}>
                        {formType === 'contact'
                          ? "Tell us about your project and we'll get back to you ASAP."
                          : "We're hiring."}
                      </p>
                    </div>

                    <div className={cn("hidden space-y-3 border-t pt-6 lg:block", isDark ? "border-white/10" : "border-border/60")}>
                      <a
                        href={siteConfig.contact.emailHref}
                        className={cn("block text-sm font-medium transition-colors", isDark ? "text-white/80 hover:text-primary" : "text-foreground hover:text-primary-ink")}
                      >
                        {siteConfig.contact.email}
                      </a>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className={cn("block text-sm font-medium transition-colors", isDark ? "text-white/80 hover:text-primary" : "text-foreground hover:text-primary-ink")}
                      >
                        {siteConfig.contact.phone}
                      </a>
                      <p className={cn("max-w-[26ch] text-xs leading-relaxed", isDark ? "text-white/50" : "text-muted-foreground")}>
                        Based in Kerala, India — working with teams worldwide. We reply within one
                        working day.
                      </p>
                    </div>
                  </div>

                  <div className={cn("lg:col-span-7 lg:pl-16 lg:border-l", isDark ? "lg:border-white/10" : "lg:border-border/50")}>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className={cn("ml-1 block text-[10px] font-semibold uppercase tracking-[0.18em]", isDark ? "text-white/50" : "text-muted-foreground")}>Name</label>
                          <input
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            type="text"
                            placeholder="Full name"
                            className={cn("h-14 w-full rounded-xl border px-5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2", isDark ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:ring-primary/60" : "border-border bg-white text-foreground placeholder:text-muted-foreground focus-visible:border-primary-ink focus-visible:ring-primary-ink/25")}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className={cn("ml-1 block text-[10px] font-semibold uppercase tracking-[0.18em]", isDark ? "text-white/50" : "text-muted-foreground")}>Email</label>
                          <input
                            required
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            type="email"
                            placeholder="work@domain.com"
                            className={cn("h-14 w-full rounded-xl border px-5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2", isDark ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:ring-primary/60" : "border-border bg-white text-foreground placeholder:text-muted-foreground focus-visible:border-primary-ink focus-visible:ring-primary-ink/25")}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                          <label className={cn("ml-1 block text-[10px] font-semibold uppercase tracking-[0.18em]", isDark ? "text-white/50" : "text-muted-foreground")}>Phone</label>
                        <input
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          type="tel"
                          placeholder="+1 (000) 000-0000"
                          className={cn("h-14 w-full rounded-xl border px-5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2", isDark ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:ring-primary/60" : "border-border bg-white text-foreground placeholder:text-muted-foreground focus-visible:border-primary-ink focus-visible:ring-primary-ink/25")}
                        />
                      </div>
                      <div className="space-y-2">
                          <label className={cn("ml-1 block text-[10px] font-semibold uppercase tracking-[0.18em]", isDark ? "text-white/50" : "text-muted-foreground")}>Message</label>
                          <textarea
                            required
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows={4}
                            placeholder={formType === 'contact' ? "What do you need help with?" : "Tell us about your experience..."}
                          className={cn("w-full resize-none rounded-xl border px-5 py-4 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2", isDark ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:ring-primary/60" : "border-border bg-white text-foreground placeholder:text-muted-foreground focus-visible:border-primary-ink focus-visible:ring-primary-ink/25")}
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className={cn("h-14 w-full rounded-xl text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors disabled:opacity-50", isDark ? "bg-primary text-black hover:bg-primary/90" : "bg-primary-ink text-white hover:bg-[#0a5f47]")}
                      >
                        {isLoading ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          formType === 'contact' ? "Send enquiry" : "Apply now"
                        )}
                      </Button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-6 py-20 text-center">
                  <div className={cn("grid h-20 w-20 place-items-center rounded-full", isDark ? "bg-primary/10" : "bg-secondary")}>
                    <CheckCircle className={cn("h-10 w-10", isDark ? "text-primary" : "text-primary-ink")} />
                  </div>
                  <div className="space-y-2">
                    <h2 className={cn("text-4xl font-bold leading-none tracking-[-0.03em]", isDark ? "text-white" : "text-foreground")}>Message sent</h2>
                    <p className={cn("text-base font-medium", isDark ? "text-white/60" : "text-muted-foreground")}>We&apos;ll get back to you shortly.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Classy Mobile Navigation Drawer */}
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm transition-opacity duration-500 lg:hidden",
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[100] w-[90vw] max-w-xs shadow-2xl transition-transform duration-700 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] lg:hidden overflow-y-auto",
          isDark ? "bg-black border-l border-white/10 text-white" : "bg-white backdrop-blur-2xl border-l border-border",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full uppercase px-8 py-10">
          <div className="flex justify-center items-center mb-16 relative">
            <Logo simple variant="header" light={isDark} className="scale-125" />
            <Button
              ref={menuCloseRef}
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className={cn("rounded-full absolute right-0", isDark ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/5 text-foreground hover:bg-black/10")}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="flex flex-col items-center justify-center gap-8 mb-16">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                className={cn("text-2xl font-bold tracking-[-0.03em] transition-colors duration-300 relative group", isDark ? "text-white hover:text-primary" : "text-foreground hover:text-primary-ink")}
                onClick={(e) => {
                  if (link.name === 'Careers') {
                    e.preventDefault();
                    toggleForm('career');
                    setMenuOpen(false);
                  } else if (link.href.startsWith('#')) {
                    e.preventDefault();
                    setMenuOpen(false);
                    setTimeout(() => {
                      const element = document.getElementById(link.href.substring(1));
                      if (element) {
                        smoothScrollTo(element);
                      } else {
                        window.location.href = '/' + link.href;
                      }
                    }, 500);
                  } else {
                    setMenuOpen(false);
                  }
                }}
              >
                {link.name}
                <span className={cn("absolute -bottom-2 left-1/2 h-px w-0 transition-all duration-500 group-hover:w-16 group-hover:-translate-x-1/2", isDark ? "bg-primary" : "bg-primary-ink")}></span>
              </a>
            ))}
          </nav>
          <div className="mt-auto pb-8 space-y-4">
            {!isDark && (
              <Button size="xl" className={cn("h-14 w-full rounded-xl text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors", isDark ? "bg-primary text-black" : "bg-primary-ink text-white hover:bg-[#0a5f47]")} onClick={() => { trackStartProject(); toggleForm('contact'); setMenuOpen(false); }}>
                Start a project
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
