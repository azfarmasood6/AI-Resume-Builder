"use client";

interface TemplateProps {
  resume: {
    name: string;
    job: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    image?: string;
    themeColor: string;
    skills: Array<{ name: string; level: string }>;
    experience: Array<{
      title: string;
      company: string;
      address: string;
      startDate: string;
      endDate: string;
      summary: string;
    }>;
    education: Array<{
      name: string;
      address: string;
      qualification: string;
      year: string;
    }>;
  };
}

export function OscarWardTemplate({ resume }: TemplateProps) {
  // Helper to create semi-transparent version of theme color
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <div
      style={{
        display: 'flex',
        width: '210mm',
        height: '297mm',
        backgroundColor: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden'
      }}
    >
      {/* Left Sidebar - Dark theme color */}
      <div
        style={{
          width: '33.333333%',
          color: '#ffffff',
          backgroundColor: hexToRgba(resume.themeColor, 0.85),
          padding: '48px 32px'
        }}
      >
        {/* Circular Photo */}
        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'center' }}>
          {resume.image ? (
            <img
              src={resume.image}
              alt={resume.name}
              style={{
                borderColor: resume.themeColor,
                width: '120px',
                height: '120px',
                borderRadius: '9999px',
                borderWidth: '4px',
                borderStyle: 'solid',
                objectFit: 'cover',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
            />
          ) : (
            <div
              style={{
                borderColor: '#ffffff',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '9999px',
                borderWidth: '4px',
                borderStyle: 'solid',
                backgroundColor: '#d9d9d9',
                boxShadow: '0 10px 15px -3px #00000019'
              }}
            >
              <span
                style={{
                  color: '#ffffff',
                  fontSize: '48px',
                  fontWeight: 'bold'
                }}
              >
                {resume.name?.charAt(0) || "?"}
              </span>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div style={{ marginBottom: '32px' }}>
          <h3
            style={{
              marginBottom: '16px',
              borderBottom: '2px solid #cccccc',
              paddingBottom: '8px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#ffffff',
              fontSize: '16px'
            }}
          >
            Contact
          </h3>
          <div style={{ fontSize: '13px' }}>
            {resume.email && (
              <div style={{ marginBottom: '12px', wordBreak: 'break-word' }}>
                <p style={{ fontWeight: '600', color: '#ffffff', marginBottom: '4px' }}>Email</p>
                <p style={{ color: '#f5f5f5' }}>{resume.email}</p>
              </div>
            )}
            {resume.phone && (
              <div style={{ marginBottom: '12px' }}>
                <p style={{ fontWeight: '600', color: '#ffffff', marginBottom: '4px' }}>Phone</p>
                <p style={{ color: '#f5f5f5' }}>{resume.phone}</p>
              </div>
            )}
            {resume.address && (
              <div style={{ marginBottom: '12px' }}>
                <p style={{ fontWeight: '600', color: '#ffffff', marginBottom: '4px' }}>Address</p>
                <p style={{ color: '#f5f5f5' }}>{resume.address}</p>
              </div>
            )}
          </div>
        </div>

        {/* Education Section */}
        {resume.education && resume.education.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <h3
              style={{
                marginBottom: '16px',
                borderBottom: '2px solid #cccccc',
                paddingBottom: '8px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#ffffff',
                fontSize: '16px'
              }}
            >
              Education
            </h3>
            <div>
              {resume.education.map((edu, index) => (
                <div key={index} style={{ fontSize: '13px', marginBottom: '16px' }}>
                  <p style={{ fontWeight: 'bold', color: '#ffffff', marginBottom: '4px' }}>{edu.qualification}</p>
                  <p style={{ color: '#f5f5f5', marginBottom: '2px' }}>{edu.name}</p>
                  <p style={{ color: '#e0e0e0', fontSize: '12px' }}>
                    {edu.address} • {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Section */}
        {resume.skills && resume.skills.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <h3
              style={{
                marginBottom: '16px',
                borderBottom: '2px solid #cccccc',
                paddingBottom: '8px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#ffffff',
                fontSize: '16px'
              }}
            >
              Skills
            </h3>
            <div>
              {resume.skills.map((skill, index) => (
                <div key={index} style={{ marginBottom: '12px' }}>
                  <p style={{ marginBottom: '8px', fontWeight: '600', color: '#ffffff', fontSize: '13px' }}>{skill.name}</p>
                  <div style={{ width: '100%', borderRadius: '9999px', backgroundColor: '#b3b3b3', height: '8px' }}>
                    <div
                      style={{
                        backgroundColor: '#ffffff',
                        height: '8px',
                        borderRadius: '9999px',
                        width:
                          skill.level === "Expert"
                            ? "100%"
                            : skill.level === "Advanced"
                            ? "80%"
                            : skill.level === "Intermediate"
                            ? "60%"
                            : "40%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Achievements/Certifications Placeholder */}
        <div>
          <h3
            style={{
              marginBottom: '16px',
              borderBottom: '2px solid #cccccc',
              paddingBottom: '8px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#ffffff',
              fontSize: '16px'
            }}
          >
            Achievements
          </h3>
          <div style={{ color: '#e0e0e0', fontSize: '13px', lineHeight: '1.6' }}>
            <p style={{ marginBottom: '4px' }}>• Professional certifications</p>
            <p>• Awards & recognition</p>
          </div>
        </div>
      </div>

      {/* Right Content Area - Light theme color */}
      <div
        style={{
          flex: '1',
          backgroundColor: hexToRgba(resume.themeColor, 0.1),
          padding: '48px 40px'
        }}
      >
        {/* Name & Title */}
        <div style={{ marginBottom: '32px', borderBottom: '1px solid #475569', paddingBottom: '24px' }}>
          <h1
            style={{
              marginBottom: '12px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: resume.themeColor,
              fontSize: '36px',
              lineHeight: '1.2'
            }}
          >
            {resume.name || "Your Name"}
          </h1>
          <h2 style={{ fontWeight: '300', color: '#374151', fontSize: '20px' }}>
            {resume.job || "Your Job Title"}
          </h2>
        </div>

        {/* Professional Overview */}
        {resume.summary && (
          <div style={{ marginBottom: '32px' }}>
            <h3
              style={{
                marginBottom: '16px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: resume.themeColor,
                fontSize: '18px'
              }}
            >
              Professional Overview
            </h3>
            <p style={{ lineHeight: '1.6', color: '#374151', fontSize: '14px' }}>{resume.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {resume.experience && resume.experience.length > 0 && (
          <div>
            <h3
              style={{
                marginBottom: '20px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: resume.themeColor,
                fontSize: '18px'
              }}
            >
              Work Experience
            </h3>
            <div>
              {resume.experience.map((exp, index) => (
                <div
                  key={index}
                  style={{
                    borderLeft: `4px solid ${resume.themeColor}`,
                    paddingLeft: '20px',
                    marginBottom: '24px'
                  }}
                >
                  <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontWeight: 'bold', color: '#111827', fontSize: '16px', marginBottom: '4px' }}>{exp.title}</h4>
                      <p
                        style={{
                          fontWeight: '600',
                          color: resume.themeColor,
                          fontSize: '14px'
                        }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', color: '#4b5563', fontSize: '12px' }}>
                      {exp.startDate && exp.endDate && (
                        <p>{`${exp.startDate} - ${exp.endDate}`}</p>
                      )}
                      {exp.address && <p>{exp.address}</p>}
                    </div>
                  </div>
                  {exp.summary && (
                    <p style={{ lineHeight: '1.6', color: '#374151', fontSize: '14px' }}>
                      {exp.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

