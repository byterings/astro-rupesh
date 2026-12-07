'use client';

import { createContext, Fragment, useContext, useEffect, useState } from 'react';
import { LegalButton } from './site-controls';
import { services } from './services';

const ConsultationContext = createContext(null);

export function ConsultationProvider({ children }) {
  const [category, setCategory] = useState('');
  const [service, setService] = useState('');

  function selectCategory(value) {
    setCategory(value);
    setService('');
  }

  return (
    <ConsultationContext.Provider value={{ category, service, selectCategory, setService }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function ServiceLink({ category }) {
  const { selectCategory } = useContext(ConsultationContext);

  function chooseService(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    selectCategory(category);
    requestAnimationFrame(() => document.getElementById('service').focus({ preventScroll: true }));
  }

  return <a className="service-link" href="#consultation" onClick={chooseService}>Request consultation <span aria-hidden="true">↗</span></a>;
}

function InputField({ label, name = label, type = 'text', required = true, ...attributes }) {
  return (
    <label>
      {label}
      <input name={name} type={type} required={required} {...attributes} />
    </label>
  );
}

function ChoiceField({ label, options }) {
  return (
    <label>
      {label}
      <select name={label} required defaultValue="">
        <option value="">Choose</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function BirthFields({ prefix }) {
  return (
    <>
      <InputField label={prefix + ' date of birth'} type="date" />
      <InputField label={prefix + ' time of birth'} type="time" />
      <InputField label={prefix + ' place of birth'} />
    </>
  );
}

function ServiceFields({ category, service }) {
  if (!service) return null;

  switch (category) {
    case 'Personal Consultation':
      return <BirthFields prefix="Your" />;

    case 'Name & Numerology':
      if (service === 'Personal Name Correction') {
        return (
          <>
            <InputField label="Current name" />
            <BirthFields prefix="Your" />
            <InputField label="Suggested name (optional)" required={false} />
          </>
        );
      }

      if (service === 'Baby Name Allotment') {
        return (
          <>
            <ChoiceField label="Baby’s gender" options={['Female', 'Male', 'Other / prefer to discuss']} />
            <BirthFields prefix="Baby" />
            <InputField label="Parent name" />
            <InputField label="Suggested names (optional)" required={false} />
          </>
        );
      }

      return (
        <>
          {service === 'Company Name Correction' && <InputField label="Existing company name" />}
          <InputField label="Business category" />
          <InputField label="Owner / founder name" />
          <BirthFields prefix="Founder" />
          {service === 'New Company Name' && <InputField label="Preferred initials (optional)" required={false} />}
        </>
      );

    case 'Matchmaking':
      return ['First individual', 'Second individual'].map(prefix => (
        <Fragment key={prefix}>
          <InputField label={prefix + ' name'} />
          <BirthFields prefix={prefix} />
        </Fragment>
      ));

    case 'Vastu Consultation': {
      const online = service === 'Online Consultation';
      const offline = service === 'Offline Consultation / Site Visit';
      const preferences = online ? ['Online'] : offline ? ['Offline / site visit'] : ['Online', 'Offline / site visit'];

      return (
        <>
          {service === 'Commercial Vastu' && <InputField label="Owner / business details" />}
          {(online || offline) && <ChoiceField label="Property type" options={['Residential', 'Commercial']} />}
          <InputField label="Property address" />
          <InputField label="Property size (optional)" required={false} />
          <InputField label="Facing direction (optional)" required={false} />
          <InputField label="Floor plan" type="file" accept=".pdf,.png,.jpg,.jpeg" />
          <ChoiceField label="Consultation preference" options={preferences} />
        </>
      );
    }

    case 'Healing & Energy':
      return (
        <>
          <InputField label="City" />
          <InputField label="Date of birth (if relevant)" type="date" required={false} />
        </>
      );

    default:
      return null;
  }
}

export function EnquiryForm() {
  const { category, service, selectCategory, setService } = useContext(ConsultationContext);
  const [minDate, setMinDate] = useState('');
  const [status, setStatus] = useState('');
  const options = services.find(item => item.category === category)?.options ?? [];

  useEffect(() => {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000);
    setMinDate(localDate.toISOString().slice(0, 10));
  }, []);

  function previewEnquiry(event) {
    event.preventDefault();
    setStatus('Your enquiry is complete. This preview has not sent your details or attachment.');
  }

  return (
    <form className="enquiry-form" onSubmit={previewEnquiry} onChange={() => setStatus('')}>
      <h3>Consultation enquiry</h3>
      <fieldset disabled={!minDate} aria-label="Enquiry details">
        <div className="form-fields">
          <label>
            Service category
            <select id="category" name="category" required value={category} onChange={event => selectCategory(event.target.value)}>
              <option value="">Choose category</option>
              {services.map(item => <option key={item.category}>{item.category}</option>)}
            </select>
          </label>
          <label>
            Sub-service
            <select id="service" name="service" required disabled={!category} value={service} onChange={event => setService(event.target.value)}>
              <option value="">Choose service</option>
              {options.map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
          <InputField label="Full name" name="name" autoComplete="name" />
          <InputField label="Mobile number" name="mobile" type="tel" autoComplete="tel" />
          <InputField label="Email (optional)" name="email" type="email" autoComplete="email" required={false} />
          <InputField label="Preferred date" name="date" type="date" min={minDate || undefined} />
          <InputField label="Preferred time (optional)" name="time" type="time" required={false} />
          <ServiceFields key={service} category={category} service={service} />
        </div>
        <label>Concern or requirements<textarea name="concern" rows={4} required /></label>
        <label>Additional notes (optional)<textarea name="notes" rows={2} /></label>
        <div className="consent">
          <input id="consent" type="checkbox" required name="consent" />
          <div>
            <label htmlFor="consent">I have read the privacy notice and consent to processing for this enquiry when live.</label>
            <LegalButton dialogId="privacy-notice">Read the privacy notice</LegalButton>
          </div>
        </div>
        <button className="button button-dark" type="submit" onClick={() => setStatus('')}>Preview enquiry</button>
      </fieldset>
      <p className="enquiry-status" role="status">{status}</p>
      <noscript>Enable JavaScript to preview the enquiry form.</noscript>
    </form>
  );
}
