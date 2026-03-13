import React from 'react';

const RulesSection: React.FC = () => {
  const rules = [
    "ID verification is mandatory. You must present a valid ID card upon pickup of the shisha set.",
    "Any damage, breakage, or loss of components will incur a standard replacement fee of Kshs 10,000/=. Please handle with care.",
    "Each purchase includes one complimentary flavor of your choice. Additional flavors must be purchased separately.",
    "Coal and extra flavor refills are sold separately and can be added to your order at checkout.",
    "Health Warning: This product contains nicotine. Smoking is injurious to health. Not for sale to persons under the age of 18.",
    "The management reserves the right to refuse service or terminate rentals in case of policy violations.",
    "All equipment must be returned in its original condition within the agreed timeframe to avoid late fees.",
    "Transparency Guarantee: We ensure 100% honesty in our pricing and product quality. No hidden charges."
  ];

  return (
    <section 
      style={{ 
        padding: '6rem 2rem', 
        backgroundColor: 'var(--color-bg-light)', 
        borderTop: '1px solid #e5e5e5' 
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: 'clamp(2rem, 5vw, 3rem)', 
          fontWeight: 600, 
          marginBottom: '3rem', 
          color: '#1d1d1f'
        }}>
          Important Information.
        </h2>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1.5rem',
          color: '#424245',
          fontSize: '1rem',
          lineHeight: '1.6',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          fontWeight: 400
        }}>
          {rules.map((rule, index) => (
            <p key={index} style={{ paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
              <span style={{ fontWeight: 600, marginRight: '0.5rem', color: '#1d1d1f' }}>{index + 1}.</span> {rule}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RulesSection;
