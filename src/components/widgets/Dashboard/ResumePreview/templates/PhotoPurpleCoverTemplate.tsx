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

export function PhotoPurpleCoverTemplate({ resume }: TemplateProps) {
  // Helper to lighten color for backgrounds
  const lightenColor = (hex: string, percent: number) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = ((num >> 8) & 0x00ff) + amt;
    const B = (num & 0x0000ff) + amt;
    return `#${(
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)}`;
  };

  const lightBg = lightenColor(resume.themeColor, 85);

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
      {/* Left Sidebar - Theme Color */}
      <div
        style={{
          width: '33.333333%',
          backgroundColor: resume.themeColor,
          padding: '32px 24px',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Profile Photo */}
        {resume.image ? (
          <img
            src={resume.image}
            alt={resume.name}
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '4px',
              border: '4px solid #ffffff',
              objectFit: 'cover',
              marginBottom: '24px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
          />
        ) : (
          <div
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '4px',
              border: '4px solid #ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
          >
            <span style={{ fontSize: '48px', fontWeight: 'bold', color: '#ffffff' }}>
              {resume.name?.charAt(0) || "?"}
            </span>
          </div>
        )}

        {/* Contact Section */}
        <div style={{ marginBottom: '24px' }}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              color: '#ffffff',
              borderBottom: '2px solid #ffffff',
              paddingBottom: '8px',
              marginBottom: '12px'
            }}
          >
            CONTACT
          </h3>
          <div style={{ fontSize: '13px', color: '#ffffff' }}>
            {resume.email && (
              <div style={{ marginBottom: '12px', wordBreak: 'break-word' }}>
                <p style={{ fontWeight: '600', marginBottom: '4px' }}>Email</p>
                <p style={{ opacity: 0.9 }}>{resume.email}</p>
              </div>
            )}
            {resume.phone && (
              <div style={{ marginBottom: '12px' }}>
                <p style={{ fontWeight: '600', marginBottom: '4px' }}>Phone</p>
                <p style={{ opacity: 0.9 }}>{resume.phone}</p>
              </div>
            )}
            {resume.address && (
              <div style={{ marginBottom: '12px' }}>
                <p style={{ fontWeight: '600', marginBottom: '4px' }}>Address</p>
                <p style={{ opacity: 0.9 }}>{resume.address}</p>
              </div>
            )}
          </div>
        </div>

        {/* Skills Section */}
        {resume.skills && resume.skills.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#ffffff',
                borderBottom: '2px solid #ffffff',
                paddingBottom: '8px',
                marginBottom: '12px'
              }}
            >
              SKILLS
            </h3>
            <div>
              {resume.skills.map((skill, index) => (
                <div key={index} style={{ marginBottom: '12px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: '#ffffff', marginBottom: '6px' }}>
                    {skill.name}
                  </p>
                  <div style={{ width: '100%', height: '8px', borderRadius: '9999px', backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
                    <div
                      style={{
                        height: '8px',
                        borderRadius: '9999px',
                        backgroundColor: '#ffffff',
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

        {/* Education Section */}
        {resume.education && resume.education.length > 0 && (
          <div>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#ffffff',
                borderBottom: '2px solid #ffffff',
                paddingBottom: '8px',
                marginBottom: '12px'
              }}
            >
              EDUCATION
            </h3>
            <div>
              {resume.education.map((edu, index) => (
                <div key={index} style={{ fontSize: '13px', color: '#ffffff', marginBottom: '16px' }}>
                  <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>{edu.qualification}</p>
                  <p style={{ opacity: 0.9, marginBottom: '2px' }}>{edu.name}</p>
                  <p style={{ fontSize: '12px', opacity: 0.75 }}>
                    {edu.address} • {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content Area */}
      <div
        style={{
          flex: 1,
          backgroundColor: lightBg,
          padding: '32px'
        }}
      >
        {/* Name & Title */}
        <div style={{ marginBottom: '24px' }}>
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              color: resume.themeColor,
              marginBottom: '8px',
              lineHeight: '1.2'
            }}
          >
            {resume.name || "Your Name"}
          </h1>
          <h2 style={{ fontSize: '24px', fontWeight: '300', color: '#374151' }}>
            {resume.job || "Your Job Title"}
          </h2>
        </div>

        {/* Professional Summary */}
        {resume.summary && (
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: resume.themeColor,
                borderBottom: `2px solid ${resume.themeColor}`,
                paddingBottom: '8px',
                marginBottom: '12px'
              }}
            >
              PROFESSIONAL SUMMARY
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151' }}>{resume.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {resume.experience && resume.experience.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: resume.themeColor,
                borderBottom: `2px solid ${resume.themeColor}`,
                paddingBottom: '8px',
                marginBottom: '12px'
              }}
            >
              WORK EXPERIENCE
            </h3>
            <div>
              {resume.experience.map((exp, index) => (
                <div key={index} style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#111827', marginBottom: '4px' }}>
                        {exp.title}
                      </h4>
                      <p style={{ fontSize: '14px', fontWeight: '600', color: '#4B5563' }}>
                        {exp.company}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '12px', color: '#6B7280' }}>
                      {exp.startDate && exp.endDate && (
                        <p>{`${exp.startDate} - ${exp.endDate}`}</p>
                      )}
                      {exp.address && <p>{exp.address}</p>}
                    </div>
                  </div>
                  {exp.summary && (
                    <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151' }}>{exp.summary}</p>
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

