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

export function BlueProfileTemplate({ resume }: TemplateProps) {
  // Helper to lighten color for background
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

  const lightBg = lightenColor(resume.themeColor, 92); // Very light shade of theme color

  return (
    <div
      style={{
        width: '210mm',
        height: '297mm',
        backgroundColor: lightBg, // Changed from #ffffff to light theme color
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden'
      }}
    >
      {/* Header with Circular Photo */}
      <div
        style={{
          position: 'relative',
          paddingLeft: '48px',
          paddingRight: '48px',
          paddingTop: '48px',
          paddingBottom: '32px',
          backgroundColor: resume.themeColor
        }}
      >
        {/* Circular Photo */}
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
          {resume.image ? (
            <img
              src={resume.image}
              alt={resume.name}
              style={{
                width: '128px',
                height: '128px',
                borderRadius: '9999px',
                border: '4px solid #ffffff',
                objectFit: 'cover',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
              }}
            />
          ) : (
            <div
              style={{
                width: '128px',
                height: '128px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '9999px',
                border: '4px solid #ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
              }}
            >
              <span style={{ fontSize: '48px', fontWeight: 'bold', color: '#ffffff' }}>
                {resume.name?.charAt(0) || "?"}
              </span>
            </div>
          )}
        </div>

        {/* Name & Title */}
        <div style={{ textAlign: 'center', color: '#ffffff' }}>
          <h1 style={{ marginBottom: '8px', fontSize: '36px', fontWeight: 'bold' }}>
            {resume.name || "Your Name"}
          </h1>
          <h2 style={{ fontSize: '20px', fontWeight: '300', opacity: 0.9 }}>
            {resume.job || "Your Job Title"}
          </h2>
        </div>

        {/* Decorative Bottom Border */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }}
        />
      </div>

      {/* Main Content */}
      <div style={{ paddingLeft: '48px', paddingRight: '48px', paddingTop: '32px', paddingBottom: '32px' }}>
        {/* Contact Info Bar */}
        <div
          style={{
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '24px',
            borderBottom: `2px solid ${resume.themeColor}`,
            paddingBottom: '16px',
            fontSize: '14px'
          }}
        >
          {resume.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: '600', color: resume.themeColor }}>
                📧
              </span>
              <span style={{ color: '#374151' }}>{resume.email}</span>
            </div>
          )}
          {resume.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: '600', color: resume.themeColor }}>
                📱
              </span>
              <span style={{ color: '#374151' }}>{resume.phone}</span>
            </div>
          )}
          {resume.address && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: '600', color: resume.themeColor }}>
                📍
              </span>
              <span style={{ color: '#374151' }}>{resume.address}</span>
            </div>
          )}
        </div>

        {/* Professional Summary */}
        {resume.summary && (
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                marginBottom: '12px',
                fontSize: '18px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: resume.themeColor
              }}
            >
              ABOUT ME
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151' }}>{resume.summary}</p>
          </div>
        )}

        {/* Two Column Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
          {/* Left Column - Skills & Education */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Skills */}
            {resume.skills && resume.skills.length > 0 && (
              <div>
                <h3
                  style={{
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    color: resume.themeColor
                  }}
                >
                  SKILLS
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {resume.skills.map((skill, index) => (
                    <div key={index}>
                      <p style={{ marginBottom: '4px', fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                        {skill.name}
                      </p>
                      <div style={{ height: '8px', width: '100%', borderRadius: '9999px', backgroundColor: '#E5E7EB' }}>
                        <div
                          style={{
                            height: '8px',
                            borderRadius: '9999px',
                            backgroundColor: resume.themeColor,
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

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
              <div>
                <h3
                  style={{
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    color: resume.themeColor
                  }}
                >
                  EDUCATION
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {resume.education.map((edu, index) => (
                    <div key={index} style={{ fontSize: '14px' }}>
                      <p style={{ fontWeight: 'bold', color: '#1F2937' }}>{edu.qualification}</p>
                      <p style={{ color: '#4B5563' }}>{edu.name}</p>
                      <p style={{ fontSize: '12px', color: '#6B7280' }}>
                        {edu.address} • {edu.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Experience */}
          <div>
            {resume.experience && resume.experience.length > 0 && (
              <div>
                <h3
                  style={{
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    color: resume.themeColor
                  }}
                >
                  WORK EXPERIENCE
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {resume.experience.map((exp, index) => (
                    <div key={index} style={{ position: 'relative', paddingLeft: '24px' }}>
                      {/* Timeline Dot */}
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '4px',
                          width: '12px',
                          height: '12px',
                          borderRadius: '9999px',
                          backgroundColor: resume.themeColor
                        }}
                      />

                      <div style={{ marginBottom: '4px' }}>
                        <h4 style={{ fontSize: '15px', fontWeight: 'bold', color: '#1F2937' }}>
                          {exp.title}
                        </h4>
                        <p
                          style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: resume.themeColor
                          }}
                        >
                          {exp.company}
                        </p>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>
                          {exp.startDate && exp.endDate
                            ? `${exp.startDate} - ${exp.endDate}`
                            : ""}
                          {exp.address && ` • ${exp.address}`}
                        </p>
                      </div>
                      {exp.summary && (
                        <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151' }}>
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
      </div>
    </div>
  );
}

