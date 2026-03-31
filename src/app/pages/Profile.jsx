import React, { useState, useEffect } from 'react';
import { sileo } from "sileo";
import ProfileCard from '../components/payment_history/ProfileCard';
import ProfileForm from '../components/payment_history/ProfileForm';

export default function Profile() {
  const [userData, setUserData] = useState({
    photoUrl: '/img/dogs/image1.png',
    userName: 'Valerie Luna',

    work_type: '',
    group: '',
    job_title: '',
    agreement_start_date: '',
    monthly_gross_salary: '',
    employee_id: '',

    cedula: '',
    email: '',
    first_name: '',
    last_name: '',

    address: '',
    city: '',
    phone: '',

    cesantias_found: '',
    eps: '',
    pensiones_found: '',

    bank_name: '',
    account_type: '',
    account_number: '',
  });

  // State para controlar el hover de cada carta
  const [hoverStates, setHoverStates] = useState({
    profileCard: false,
    workInfo: false,
    personalInfo: false,
    contactInfo: false,
    hrDocs: false,
    bankInfo: false,
  });

  useEffect(() => {
    setUserData(prev => ({
      ...prev,
      first_name: 'Valerie',
      last_name: 'Luna',
      email: 'valerie.luna@otd.com',
      employee_id: 'EMP-2026-001',
    }));
  }, []);

  const handlePhotoChange = () => {
    sileo.info({ title: "New update available" });
  };

  const handleFieldChange = (section, field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const showSuccess = (msg) => {
    sileo.success({ title: msg });
  };

  // Función para manejar hover
  const handleHover = (cardName, isHovering) => {
    setHoverStates(prev => ({
      ...prev,
      [cardName]: isHovering
    }));
  };

  // Estilo base de las cartas con efecto hover
  const getCardStyle = (isHovered) => ({
    backgroundColor: 'white',
    borderRadius: '1rem',
    padding: '1rem',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    border: '1px solid #f3f4f6',
    transform: isHovered ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
    boxShadow: isHovered 
      ? '0 25px 30px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(99, 175, 179, 0.2)' 
      : '0 1px 3px rgba(0, 0, 0, 0.1)',
  });

  return (
    <div className="container py-4" style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold" 
          style={{ 
            background: "linear-gradient(135deg, #63AFB3, #764ba2)", 
            WebkitBackgroundClip: "text", 
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>My Profile</h3>
        </div>
      </div>

      {/* TOP SECTION */}
      <div className="row g-4 mb-4">
        <div className="col-xl-4 col-lg-4">
          <div 
            style={getCardStyle(hoverStates.profileCard)}
            onMouseEnter={() => handleHover('profileCard', true)}
            onMouseLeave={() => handleHover('profileCard', false)}
          >
            <ProfileCard 
              photoUrl={userData.photoUrl}
              userName={userData.userName}
              onPhotoChange={handlePhotoChange}
            />
          </div>
        </div>

        <div className="col-xl-8 col-lg-8">
          <div 
            style={getCardStyle(hoverStates.workInfo)}
            onMouseEnter={() => handleHover('workInfo', true)}
            onMouseLeave={() => handleHover('workInfo', false)}
          >
            <ProfileForm 
              title="Work Information"
              fields={[
                { row: [
                  { name: 'work_type', label: 'Work Type', type: 'text', placeholder: 'Enter work type' },
                  { name: 'group', label: 'Group', type: 'text', placeholder: 'Enter group' }
                ]},
                { row: [
                  { name: 'job_title', label: 'Job Title', type: 'text', placeholder: 'Enter job title' },
                  { name: 'agreement_start_date', label: 'Agreement Start Date', type: 'date' }
                ]},
                { row: [
                  { name: 'monthly_gross_salary', label: 'Monthly Gross Salary', type: 'number', placeholder: 'Enter salary' },
                  { name: 'employee_id', label: 'Employee ID', type: 'text', placeholder: 'Enter ID' }
                ]},
              ]}
              formData={userData}
              onFieldChange={(f, v) => handleFieldChange('work', f, v)}
              onSubmit={() => showSuccess("Work info saved!")}
            />
          </div>
        </div>
      </div>

      {/* MIDDLE SECTION */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div 
            style={getCardStyle(hoverStates.personalInfo)}
            onMouseEnter={() => handleHover('personalInfo', true)}
            onMouseLeave={() => handleHover('personalInfo', false)}
          >
            <ProfileForm 
              title="Personal Information"
              fields={[
                { row: [
                  { name: 'cedula', label: 'ID Number', type: 'text', placeholder: '123456789' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'user@example.com' }
                ]},
                { row: [
                  { name: 'first_name', label: 'First Name', type: 'text', placeholder: 'Valerie' },
                  { name: 'last_name', label: 'Last Name', type: 'text', placeholder: 'Luna' }
                ]},
              ]}
              formData={userData}
              onFieldChange={(f, v) => handleFieldChange('personal', f, v)}
              onSubmit={() => showSuccess("Personal info saved!")}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div 
            style={getCardStyle(hoverStates.contactInfo)}
            onMouseEnter={() => handleHover('contactInfo', true)}
            onMouseLeave={() => handleHover('contactInfo', false)}
          >
            <ProfileForm 
              title="Contact Information"
              fields={[
                { name: 'address', label: 'Address', type: 'text', placeholder: 'Street 123...' },
                { row: [
                  { name: 'city', label: 'City', type: 'text', placeholder: 'City' },
                  { name: 'phone', label: 'Phone', type: 'text', placeholder: '(123) 456-7890' }
                ]},
              ]}
              formData={userData}
              onFieldChange={(f, v) => handleFieldChange('contact', f, v)}
              onSubmit={() => showSuccess("Contact info saved!")}
            />
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div 
            style={getCardStyle(hoverStates.hrDocs)}
            onMouseEnter={() => handleHover('hrDocs', true)}
            onMouseLeave={() => handleHover('hrDocs', false)}
          >
            <ProfileForm 
              title="HR Documentation"
              fields={[
                { name: 'cesantias_found', label: 'Cesantias', type: 'text' },
                { name: 'eps', label: 'EPS', type: 'text' },
                { name: 'pensiones_found', label: 'Pension', type: 'text' },
                { name: 'cesantias_certificate', label: 'Certificate', type: 'file' },
                { name: 'pensiones_certificate', label: 'Pension Certificate', type: 'file' },
              ]}
              formData={userData}
              onFieldChange={(f, v) => handleFieldChange('hr', f, v)}
              onSubmit={() => showSuccess("HR docs saved!")}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div 
            style={getCardStyle(hoverStates.bankInfo)}
            onMouseEnter={() => handleHover('bankInfo', true)}
            onMouseLeave={() => handleHover('bankInfo', false)}
          >
            <ProfileForm 
              title="Bank Information"
              fields={[
                {
                  name: 'bank_name',
                  label: 'Bank',
                  type: 'select',
                  options: [
                    { value: '', label: 'Select bank', disabled: true },
                    { value: 'bancolombia', label: '  Bancolombia' },
                    { value: 'davivienda', label: '  Davivienda' },
                    { value: 'bbva', label: '  BBVA Colombia' },
                    { value: 'bogota', label: '  Banco de Bogotá' },
                    { value: 'occidente', label: '  Banco de Occidente' },
                    { value: 'popular', label: '  Banco Popular' },
                    { value: 'caja_social', label: '  Banco Caja Social' },
                    { value: 'gnb_sudameris', label: '  GNB Sudameris' },
                    { value: 'av_villas', label: '  AV Villas' },
                    { value: 'colpatria', label: '  Colpatria (Scotiabank)' },
                    { value: 'pichincha', label: '  Banco Pichincha' },
                    { value: 'itau', label: '  Itaú Colombia' },
                    { label: '💳 Bancos Digitales', disabled: true, isGroup: true },
                    { value: 'nu', label: '  Nu Colombia' },
                    { value: 'lulo', label: '  Lulo Bank' },
                    { value: 'rappipay', label: '  RappiPay' },
                    { value: 'dolarapp', label: '  DolarApp' }
                  ]
                },
                {
                  name: 'account_type',
                  label: 'Account Type',
                  type: 'radio',
                  options: [
                    { value: 'savings', label: 'Savings' },
                    { value: 'checking', label: 'Checking' }
                  ]
                },
                { name: 'account_number', label: 'Account Number', type: 'text' },
                { name: 'bank_certificate', label: 'Bank Certificate', type: 'file' }
              ]}
              formData={userData}
              onFieldChange={(f, v) => handleFieldChange('bank', f, v)}
              onSubmit={() => showSuccess("Bank info saved!")}
            />
          </div>
        </div>
      </div>

      {/* Estilos adicionales */}
      <style jsx>{`
        @keyframes subtleGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(99, 175, 179, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(99, 175, 179, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(99, 175, 179, 0);
          }
        }
        .card-hover-effect:hover {
          animation: subtleGlow 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}