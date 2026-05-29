'use client';

import React, { useState, useEffect, useMemo } from 'react';

// ===== IMAGENS DOS PRODUTOS (base64 embarcado pro preview) =====
const IMAGES = {
  img01: '/produtos/01.jpg',
  img02: '/produtos/02.jpg',
  img03: '/produtos/03.jpg',
  img04: '/produtos/04.jpg',
  img05: '/produtos/05.jpg',
  img06: '/produtos/06.jpg',
  img07: '/produtos/07.jpg',
  img08: '/produtos/08.jpg',
  img09: '/produtos/09.jpg',
  img10: '/produtos/10.jpg',
  img11: '/produtos/11.jpg',
  img12: '/produtos/12.jpg',
  img13: '/produtos/13.jpg',
  img14: '/produtos/14.jpg',
  img15: '/produtos/15.jpg',
  img16: '/produtos/16.jpg',
  img17: '/produtos/17.jpg',
  img18: '/produtos/18.jpg',
  img19: '/produtos/19.jpg',
};

// ===== PALETA =====
const COLORS = {
  bg: '#FAFAF7',
  bgSoft: '#F5F3EC',
  bgCard: '#FFFFFF',
  navy: '#1E2A5E',
  navyDeep: '#0E1A3A',
  yellow: '#FFD60A',
  yellowSoft: '#FFF4B8',
  textMuted: '#7B7B7B',
  border: '#EAE7DD',
  borderSoft: '#F0EDE3',
  green: '#25D366',
};

// ===== CATÁLOGO =====
const PRODUCTS = [
  { id: 1, name: 'Bota Cano Longo Texana Preta', desc: 'Couro com bordados western, salto bloco', price: 549.90, image: IMAGES.img01, category: 'bota', range: 'acima-500' },
  { id: 2, name: 'Bota Cano Longo Camurça Caramelo', desc: 'Camurça premium, salto bloco confortável', price: 469.90, image: IMAGES.img02, category: 'bota', range: '350-500' },
  { id: 3, name: 'Bota Cano Médio Bico Fino Marrom', desc: 'Couro liso, salto agulha, sofisticado', price: 499.90, image: IMAGES.img03, category: 'bota', range: '350-500' },
  { id: 4, name: 'Bota Cano Longo Tratorada Marrom', desc: 'Solado robusto, fivela lateral, montaria', price: 329.90, image: IMAGES.img04, category: 'bota', range: '200-350' },
  { id: 5, name: 'Bota Cano Longo Camurça com Fivela', desc: 'Camurça caramelo, detalhe dourado no salto', price: 559.90, image: IMAGES.img05, category: 'bota', range: 'acima-500' },
  { id: 6, name: 'Bota Cano Curto com Fivelas Duplas', desc: 'Marrom escuro, salto bloco, fivelas em destaque', price: 249.90, image: IMAGES.img06, category: 'bota', range: '200-350' },
  { id: 7, name: 'Bota Cano Médio Mississipi', desc: 'Modelo versátil pra todas as ocasiões', price: 249.90, image: IMAGES.img07, category: 'bota', range: '200-350' },
  { id: 8, name: 'Ankle Boot Preta Couro Liso', desc: 'Bico fino, salto bloco, atemporal', price: 249.90, image: IMAGES.img08, category: 'bota', range: '200-350' },
  { id: 9, name: 'Ankle Boot Croco Caramelo', desc: 'Textura croco, fivela dourada, moderna e elegante', price: 289.90, image: IMAGES.img09, category: 'bota', range: '200-350' },
  { id: 10, name: 'All Star Cano Alto Bege', desc: 'Clássico em tom rosé/areia, cano alto', price: 349.90, image: IMAGES.img10, category: 'tenis', range: '350-500' },
  { id: 20, name: 'All Star Cano Baixo Bege', desc: 'Clássico em tom rosé/areia, cano baixo', price: 319.90, image: IMAGES.img10, category: 'tenis', range: '200-350' },
  { id: 11, name: 'All Star Cano Alto Jeans', desc: 'Tecido jeans azul, atitude urbana', price: 349.90, image: IMAGES.img11, category: 'tenis', range: '350-500' },
  { id: 21, name: 'All Star Cano Baixo Jeans', desc: 'Tecido jeans azul, versão cano baixo', price: 329.90, image: IMAGES.img11, category: 'tenis', range: '200-350' },
  { id: 12, name: 'Tênis Casual Marrom Listras Brancas', desc: 'Estilo retrô, camurça + nylon', price: 189.90, image: IMAGES.img12, category: 'tenis', range: 'ate-200' },
  { id: 13, name: 'Tênis Casual Branco Listras Pretas', desc: 'Clean, atemporal, sola caramelo', price: 189.90, image: IMAGES.img13, category: 'tenis', range: 'ate-200' },
  { id: 14, name: 'Tênis Sneaker Bege Areia', desc: 'Retrô com etiqueta Sneaker, conforto premium', price: 169.90, image: IMAGES.img14, category: 'tenis', range: 'ate-200' },
  { id: 15, name: 'Tênis Sneaker Listras Verdes', desc: 'Vibe vintage, listras verde-oliva delicadas', price: 169.90, image: IMAGES.img15, category: 'tenis', range: 'ate-200' },
  { id: 16, name: 'Sandália Salto Bloco Vizzano', desc: 'Tira fina, salto bloco confortável, várias cores', price: 149.88, image: IMAGES.img16, category: 'sandalia', range: 'ate-200' },
  { id: 17, name: 'Chinelo Flat Vizzano com Pedraria', desc: 'Brilho de pedras, modelo H elegante', price: 129.90, image: IMAGES.img17, category: 'sandalia', range: 'ate-200' },
  { id: 18, name: 'Rasteira Dakota Tachas Douradas', desc: 'Tiras trançadas com tachas, marrom + dourado', price: null, priceLabel: 'Sob consulta', image: IMAGES.img18, category: 'sandalia', range: 'ate-200' },
  { id: 19, name: 'Rasteira Akazzo Tachas Douradas', desc: 'Tiras cruzadas em couro, detalhes dourados', price: 99.90, image: IMAGES.img19, category: 'sandalia', range: 'ate-200' },
];

const RANGES_MAP = {
  'ate-200': { label: 'Até R$ 200', desc: 'Carinhoso' },
  '200-350': { label: 'R$ 200–350', desc: 'Especial' },
  '350-500': { label: 'R$ 350–500', desc: 'Surpreendente' },
  'acima-500': { label: 'Acima de R$ 500', desc: 'Inesquecível' },
};

const WHATSAPP_NUMBER = '5533999705543';

const formatPrice = (p) => p === null ? 'Sob consulta' : `R$ ${p.toFixed(2).replace('.', ',')}`;

// ===== CONTAGEM REGRESSIVA =====
function useCountdown(targetDate) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) { setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

function TopBar() {
  const target = useMemo(() => new Date('2026-06-12T00:00:00-03:00'), []);
  const t = useCountdown(target);
  return (
    <div style={{
      background: COLORS.navy,
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontFamily: "'DM Mono', monospace",
      fontSize: 11,
      letterSpacing: '0.1em',
      color: 'rgba(255,255,255,0.85)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <span style={{ color: COLORS.yellow }}>♥</span>
      <span style={{ opacity: 0.7 }}>FALTAM</span>
      <span style={{ color: COLORS.yellow, fontWeight: 600 }}>
        {String(t.days).padStart(2,'0')}D · {String(t.hours).padStart(2,'0')}H · {String(t.minutes).padStart(2,'0')}M
      </span>
      <span style={{ opacity: 0.7 }}>· DIA DOS NAMORADOS</span>
    </div>
  );
}

function Header({ greeting = 'Bem-vinda', onLogo }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 24px 8px',
    }}>
      <button
        onClick={onLogo}
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: COLORS.yellow,
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(255,214,10,0.3)',
        }}
        aria-label="Sirigaita"
      >
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          color: COLORS.navy,
          letterSpacing: '-0.02em',
          fontWeight: 900,
        }}>SG</span>
      </button>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        background: COLORS.bgSoft,
        borderRadius: 100,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        color: COLORS.navy,
        fontWeight: 500,
      }}>
        <span style={{ color: COLORS.yellow }}>♥</span>
        {greeting}
      </div>
    </div>
  );
}

// ===== HOME =====
function HomeScreen({ onStart, onUrgent, onBrowse }) {
  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting="Edição Especial" />

      <div style={{ padding: '24px 24px 0' }}>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          color: COLORS.textMuted,
          marginBottom: 6,
        }}>
          Sirigaita Calçados apresenta
        </div>

        <h1 style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 42,
          lineHeight: 1.02,
          color: COLORS.navy,
          margin: 0,
          fontWeight: 600,
          letterSpacing: '-0.02em',
        }}>
          O presente<br/>
          <span style={{ fontStyle: 'italic', fontWeight: 500 }}>perfeito</span> pra ela.
        </h1>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 15,
          color: COLORS.textMuted,
          marginTop: 14,
          marginBottom: 24,
          lineHeight: 1.5,
          maxWidth: 320,
        }}>
          Botas, tênis e sandálias selecionadas — em 3 passos rápidos.
        </p>
      </div>

      {/* Hero com fotos reais */}
      <div style={{ padding: '0 24px' }}>
        <div style={{
          background: COLORS.bgSoft,
          borderRadius: 24,
          padding: 18,
          position: 'relative',
        }}>
          <div style={{
            display: 'inline-block',
            background: COLORS.navy,
            color: COLORS.yellow,
            padding: '5px 12px',
            borderRadius: 100,
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.15em',
            marginBottom: 14,
            fontWeight: 600,
          }}>
            ✦ COLEÇÃO 2026
          </div>

          <div style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 22,
            color: COLORS.navy,
            fontWeight: 600,
            lineHeight: 1.15,
            marginBottom: 4,
          }}>
            21 peças, <span style={{ fontStyle: 'italic' }}>uma</span> certa pra ela
          </div>

          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: COLORS.textMuted,
            marginBottom: 14,
          }}>
            Curadoria por estilo, ocasião e investimento.
          </div>

          {/* Galeria horizontal de fotos reais */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 6,
          }}>
            {[1, 2, 9, 10, 16].map(id => {
              const p = PRODUCTS.find(x => x.id === id);
              return (
                <div key={id} style={{
                  aspectRatio: '1',
                  background: COLORS.bgCard,
                  borderRadius: 10,
                  overflow: 'hidden',
                  boxShadow: '0 2px 6px rgba(30,42,94,0.06)',
                }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          onClick={onStart}
          style={{
            padding: '18px 24px',
            background: COLORS.yellow,
            border: 'none',
            borderRadius: 16,
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            fontWeight: 700,
            color: COLORS.navy,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 8px 24px rgba(255,214,10,0.35)',
          }}
        >
          Encontrar o presente
          <span style={{ fontSize: 16 }}>→</span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            onClick={onBrowse}
            style={{
              padding: '14px 16px',
              background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 16,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: COLORS.navy,
              cursor: 'pointer',
            }}
          >
            👁 Ver tudo
          </button>
          <button
            onClick={onUrgent}
            style={{
              padding: '14px 16px',
              background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 16,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: COLORS.navy,
              cursor: 'pointer',
            }}
          >
            <span style={{ color: COLORS.yellow }}>⚡</span> Pra hoje
          </button>
        </div>
      </div>

      <div style={{
        padding: '28px 24px 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 8,
      }}>
        {[
          { icon: '✦', title: '3 passos', sub: 'rápido' },
          { icon: '♥', title: 'Curado', sub: 'pra ela' },
          { icon: '✈', title: 'Entrega', sub: 'na data' },
        ].map((f, i) => (
          <div key={i} style={{
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.borderSoft}`,
            borderRadius: 14,
            padding: '14px 8px',
            textAlign: 'center',
          }}>
            <div style={{ color: COLORS.yellow, fontSize: 16, marginBottom: 4 }}>{f.icon}</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: COLORS.navy }}>{f.title}</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted }}>{f.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepIndicator({ current, total }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === current ? 32 : 8,
          height: 8,
          background: i <= current ? COLORS.yellow : COLORS.border,
          borderRadius: 100,
          transition: 'all 0.3s',
        }} />
      ))}
      <span style={{
        marginLeft: 10,
        fontFamily: "'DM Mono', monospace",
        fontSize: 10,
        letterSpacing: '0.15em',
        color: COLORS.textMuted,
        fontWeight: 600,
      }}>
        {current + 1}/{total}
      </span>
    </div>
  );
}

function OptionCard({ selected, onClick, label, desc, emoji }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '20px 16px',
        background: selected ? COLORS.navy : COLORS.bgCard,
        border: selected ? `2px solid ${COLORS.navy}` : `1.5px solid ${COLORS.border}`,
        borderRadius: 18,
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s',
        minHeight: 100,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 8,
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {emoji && (
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: selected ? COLORS.yellow : COLORS.bgSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
          }}>{emoji}</div>
        )}
        {selected && (
          <div style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: COLORS.yellow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: COLORS.navy,
            fontSize: 11,
            fontWeight: 700,
          }}>✓</div>
        )}
      </div>

      <div>
        <div style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 17,
          fontWeight: 600,
          color: selected ? COLORS.bgCard : COLORS.navy,
          marginBottom: 2,
        }}>{label}</div>
        {desc && (
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: selected ? 'rgba(255,255,255,0.7)' : COLORS.textMuted,
          }}>{desc}</div>
        )}
      </div>
    </button>
  );
}

function QuizScreen({ step, totalSteps, title, subtitle, options, onSelect, onBack, value, emojiMap = {} }) {
  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting={`Passo ${step + 1}`} />

      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: COLORS.navy,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            padding: 0,
            marginBottom: 20,
            opacity: 0.7,
          }}
        >← Voltar</button>

        <StepIndicator current={step} total={totalSteps} />

        <h2 style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 32,
          color: COLORS.navy,
          textAlign: 'center',
          margin: '0 0 6px',
          lineHeight: 1.1,
          fontWeight: 600,
          letterSpacing: '-0.02em',
        }}>{title}</h2>

        {subtitle && (
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: COLORS.textMuted,
            textAlign: 'center',
            margin: '0 0 28px',
            maxWidth: 320,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>{subtitle}</p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {options.map(opt => (
            <OptionCard
              key={opt.key}
              selected={value === opt.key}
              onClick={() => onSelect(opt.key)}
              label={opt.label}
              desc={opt.desc}
              emoji={emojiMap[opt.key]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ===== PRODUCT CARD =====
function ProductCard({ p, featured, onSelect, onWhatsApp }) {
  return (
    <div
      onClick={() => onSelect(p)}
      style={{
        background: COLORS.bgCard,
        border: `1.5px solid ${featured ? COLORS.yellow : COLORS.border}`,
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: featured ? '0 8px 24px rgba(255,214,10,0.2)' : '0 2px 8px rgba(30,42,94,0.04)',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
    >
      {featured && (
        <div style={{
          position: 'absolute',
          top: 12,
          left: 12,
          background: COLORS.yellow,
          color: COLORS.navy,
          padding: '5px 10px',
          borderRadius: 100,
          fontFamily: "'DM Mono', monospace",
          fontSize: 9,
          letterSpacing: '0.15em',
          fontWeight: 700,
          zIndex: 2,
        }}>★ DESTAQUE</div>
      )}

      <div style={{ display: 'flex', gap: 14, padding: 14 }}>
        <div style={{
          width: 120,
          height: 140,
          background: COLORS.bgSoft,
          borderRadius: 14,
          overflow: 'hidden',
          flexShrink: 0,
          position: 'relative',
        }}>
          <img src={p.image} alt={p.name} style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }} />
          {/* Ícone de "expandir" sobreposto pra deixar claro que é clicável */}
          <div style={{
            position: 'absolute',
            bottom: 6,
            right: 6,
            width: 24,
            height: 24,
            background: 'rgba(255,255,255,0.95)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: COLORS.navy,
            fontSize: 11,
            fontWeight: 700,
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
          }}>⤢</div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
          <div>
            <div style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 16,
              color: COLORS.navy,
              fontWeight: 600,
              lineHeight: 1.2,
              marginBottom: 4,
            }}>{p.name}</div>

            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              color: COLORS.textMuted,
              lineHeight: 1.4,
            }}>{p.desc}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 8 }}>
            <div style={{
              fontFamily: "'Fraunces', serif",
              fontSize: p.price === null ? 13 : 18,
              color: COLORS.navy,
              fontWeight: 700,
            }}>{formatPrice(p.price)}</div>
            <button
              onClick={(e) => { e.stopPropagation(); onWhatsApp(p); }}
              style={{
                background: COLORS.yellow,
                color: COLORS.navy,
                padding: '8px 14px',
                borderRadius: 100,
                border: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              Quero →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== MODAL DE DETALHE DO PRODUTO =====
function ProductDetailModal({ product, onClose, onWhatsApp }) {
  // Trava o scroll do body enquanto o modal está aberto
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(14, 26, 58, 0.75)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        animation: 'fadeIn 0.2s ease-out',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: COLORS.bg,
          width: '100%',
          maxWidth: 480,
          maxHeight: '92vh',
          borderRadius: '24px 24px 0 0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Drag handle */}
        <div style={{
          width: '100%',
          padding: '10px 0 4px',
          display: 'flex',
          justifyContent: 'center',
        }}>
          <div style={{
            width: 44,
            height: 4,
            background: COLORS.border,
            borderRadius: 100,
          }} />
        </div>

        {/* Header com botão fechar */}
        <div style={{
          padding: '8px 20px 12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.2em',
            color: COLORS.textMuted,
            fontWeight: 600,
          }}>
            SIRIGAITA · #{String(product.id).padStart(3, '0')}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: COLORS.bgSoft,
              border: 'none',
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              color: COLORS.navy,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
            }}
            aria-label="Fechar"
          >✕</button>
        </div>

        {/* Conteúdo scrollável */}
        <div style={{ overflowY: 'auto', flex: 1, paddingBottom: 20 }}>
          {/* Imagem grande */}
          <div style={{
            width: '100%',
            aspectRatio: '4/5',
            background: COLORS.bgSoft,
            position: 'relative',
            overflow: 'hidden',
          }}>
            <img src={product.image} alt={product.name} style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }} />
          </div>

          {/* Info */}
          <div style={{ padding: '24px 24px 0' }}>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 28,
              color: COLORS.navy,
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              margin: '0 0 8px',
            }}>{product.name}</h2>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              color: COLORS.textMuted,
              lineHeight: 1.5,
              margin: '0 0 20px',
            }}>{product.desc}</p>

            {/* Preço grande */}
            <div style={{
              background: COLORS.yellowSoft,
              borderRadius: 16,
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}>
              <div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  letterSpacing: '0.15em',
                  color: COLORS.navy,
                  opacity: 0.7,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}>Investimento</div>
                <div style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: product.price === null ? 18 : 28,
                  color: COLORS.navy,
                  fontWeight: 700,
                  marginTop: 2,
                }}>{formatPrice(product.price)}</div>
              </div>
              {product.price !== null && (
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: COLORS.navy,
                  opacity: 0.7,
                  textAlign: 'right',
                  lineHeight: 1.3,
                }}>
                  ou parcelado<br/>no cartão
                </div>
              )}
            </div>

            {/* Features destacados */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBottom: 24,
            }}>
              <div style={{
                background: COLORS.bgCard,
                border: `1px solid ${COLORS.borderSoft}`,
                borderRadius: 14,
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <div style={{ fontSize: 18, color: COLORS.yellow }}>✦</div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: COLORS.navy }}>Entrega</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted }}>garantida na data</div>
                </div>
              </div>
              <div style={{
                background: COLORS.bgCard,
                border: `1px solid ${COLORS.borderSoft}`,
                borderRadius: 14,
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <div style={{ fontSize: 18, color: COLORS.yellow }}>♥</div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: COLORS.navy }}>Embalagem</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted }}>especial gratuita</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer fixo com CTA */}
        <div style={{
          padding: '16px 24px 24px',
          background: COLORS.bg,
          borderTop: `1px solid ${COLORS.borderSoft}`,
          display: 'flex',
          gap: 10,
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '14px 20px',
              background: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 100,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: COLORS.navy,
              cursor: 'pointer',
            }}
          >Voltar</button>
          <button
            onClick={() => onWhatsApp(product)}
            style={{
              flex: 1,
              padding: '14px 20px',
              background: COLORS.green,
              border: 'none',
              borderRadius: 100,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.bgCard,
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(37,211,102,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            💬 Quero esse — falar no WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

// ===== TELA DE RESULTADO =====
function ResultScreen({ filters, onBack, onRestart, mode = 'curadoria', onSelectProduct }) {
  const matches = useMemo(() => {
    if (mode === 'urgente') {
      return PRODUCTS.filter(p => p.price !== null && p.price <= 300).slice(0, 4);
    }
    if (mode === 'browse') {
      return PRODUCTS;
    }
    // Curadoria por faixa de preço: mostra TODOS os produtos daquela faixa
    let filtered = PRODUCTS.filter(p => filters.range && p.range === filters.range);
    if (filtered.length === 0) filtered = PRODUCTS;
    return filtered;
  }, [filters, mode]);

  const persona = useMemo(() => {
    if (mode !== 'curadoria' || !filters.range) return null;
    return RANGES_MAP[filters.range]?.label || '';
  }, [filters, mode]);

  const personaTag = useMemo(() => {
    if (mode !== 'curadoria' || !filters.range) return null;
    return RANGES_MAP[filters.range]?.desc || '';
  }, [filters, mode]);

  const buildMessage = (product) => {
    let intro;
    if (mode === 'urgente') intro = 'Oi! Vim pelo app da Sirigaita 🌟 Preciso de um presente *HOJE* pro Dia dos Namorados.';
    else if (mode === 'browse') intro = 'Oi! Vim pelo app da Sirigaita 🌟 Estava navegando no catálogo.';
    else intro = 'Oi! Vim pelo app da Sirigaita 🌟 Fiz a curadoria e encontrei algumas opções perfeitas.';
    
    const detail = product
      ? `\n\nMe interessei especialmente por: *${product.name}* — ${formatPrice(product.price)}`
      : '';
    const ctx = mode === 'curadoria' && filters.range
      ? `\n\nFaixa de investimento: ${RANGES_MAP[filters.range]?.label}`
      : '';
    return encodeURIComponent(intro + detail + ctx + '\n\nPode me ajudar?');
  };

  const handleWhatsApp = (product) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage(product)}`, '_blank');
  };

  return (
    <div style={{ padding: '0 0 40px' }}>
      <Header greeting={mode === 'urgente' ? 'Entrega rápida' : mode === 'browse' ? 'Catálogo' : 'Sua seleção'} />

      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: COLORS.navy,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            padding: 0,
            marginBottom: 16,
            opacity: 0.7,
          }}
        >← Voltar</button>

        {persona && (
          <div style={{
            background: COLORS.navy,
            borderRadius: 18,
            padding: '20px 22px',
            color: COLORS.bgCard,
            marginBottom: 24,
          }}>
            <div style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.2em',
              color: COLORS.yellow,
              marginBottom: 8,
              fontWeight: 600,
            }}>
              ✦ CURADORIA PERFEITA
            </div>
            <div style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 22,
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: 6,
            }}>
              {persona}
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              opacity: 0.75,
            }}>
              {personaTag} · {matches.length} peças nesta faixa
            </div>
          </div>
        )}

        {mode === 'urgente' && (
          <>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              color: COLORS.navy,
              margin: '0 0 6px',
              lineHeight: 1.1,
              fontWeight: 600,
            }}>
              Pronto pra <span style={{ fontStyle: 'italic' }}>levar hoje</span>
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              color: COLORS.textMuted,
              margin: '0 0 24px',
            }}>
              Estoque garantido e entrega no mesmo dia.
            </p>
          </>
        )}

        {mode === 'browse' && (
          <>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              color: COLORS.navy,
              margin: '0 0 6px',
              lineHeight: 1.1,
              fontWeight: 600,
            }}>
              Catálogo <span style={{ fontStyle: 'italic' }}>completo</span>
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              color: COLORS.textMuted,
              margin: '0 0 24px',
            }}>
              21 peças selecionadas pra ela.
            </p>
          </>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {matches.map((p, idx) => (
            <ProductCard
              key={p.id}
              p={p}
              featured={idx === 0 && mode === 'curadoria'}
              onSelect={onSelectProduct}
              onWhatsApp={handleWhatsApp}
            />
          ))}
        </div>

        {mode === 'curadoria' && (
          <div style={{
            marginTop: 16,
            background: COLORS.yellowSoft,
            border: `1.5px dashed ${COLORS.yellow}`,
            borderRadius: 20,
            padding: '18px 20px',
            display: 'flex',
            gap: 14,
            alignItems: 'center',
          }}>
            <div style={{
              width: 48,
              height: 48,
              background: COLORS.yellow,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              flexShrink: 0,
            }}>🎁</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 16,
                color: COLORS.navy,
                fontWeight: 600,
                lineHeight: 1.2,
              }}>Kit Sirigaita Apaixonada</div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: COLORS.navy,
                opacity: 0.7,
                marginTop: 2,
              }}>Calçado + embalagem especial + cartão à mão</div>
            </div>
          </div>
        )}

        <div style={{
          marginTop: 24,
          background: COLORS.bgCard,
          border: `1.5px solid ${COLORS.border}`,
          borderRadius: 20,
          padding: '22px 20px',
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 18,
            color: COLORS.navy,
            fontWeight: 600,
            marginBottom: 4,
          }}>Quer ver mais opções?</div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: COLORS.textMuted,
            marginBottom: 16,
          }}>Atendimento exclusivo · entrega garantida</div>
          <button
            onClick={() => handleWhatsApp(null)}
            style={{
              background: COLORS.green,
              color: COLORS.bgCard,
              padding: '14px 28px',
              borderRadius: 100,
              border: 'none',
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(37,211,102,0.3)',
            }}
          >
            💬 Falar no WhatsApp
          </button>
        </div>

        <button
          onClick={onRestart}
          style={{
            display: 'block',
            margin: '20px auto 0',
            background: 'transparent',
            border: 'none',
            color: COLORS.textMuted,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >↺ Começar de novo</button>
      </div>
    </div>
  );
}

export default function SirigaitaApp() {
  const [screen, setScreen] = useState('home');
  const [filters, setFilters] = useState({ range: null });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleStep1 = (key) => { setFilters(f => ({ ...f, range: key })); setTimeout(() => setScreen('result'), 200); };

  const restart = () => { setFilters({ range: null }); setScreen('home'); };

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: '100vh',
      color: COLORS.navy,
      fontFamily: "'Inter', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500;1,9..144,600&family=Inter:wght@400;500;600;700;900&family=DM+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; }
        button:hover { filter: brightness(0.97); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>

      <TopBar />

      <div style={{ maxWidth: 480, margin: '0 auto', animation: 'fadeUp 0.4s ease-out' }} key={screen}>
        {screen === 'home' && (
          <HomeScreen
            onStart={() => setScreen('step1')}
            onUrgent={() => setScreen('urgent')}
            onBrowse={() => setScreen('browse')}
          />
        )}
        {screen === 'step1' && (
          <QuizScreen
            step={0} totalSteps={1}
            title="Quanto investir?"
            subtitle="Selecionamos as melhores peças da faixa"
            value={filters.range}
            onSelect={handleStep1}
            onBack={() => setScreen('home')}
            options={Object.entries(RANGES_MAP).map(([key, v]) => ({ key, ...v }))}
            emojiMap={{ 'ate-200': '♥', '200-350': '✦', '350-500': '★', 'acima-500': '◆' }}
          />
        )}
{screen === 'result' && (
          <ResultScreen filters={filters} onBack={() => setScreen('step1')} onRestart={restart} mode="curadoria" onSelectProduct={setSelectedProduct} />
        )}
        {screen === 'urgent' && (
          <ResultScreen filters={{}} onBack={() => setScreen('home')} onRestart={restart} mode="urgente" onSelectProduct={setSelectedProduct} />
        )}
        {screen === 'browse' && (
          <ResultScreen filters={{}} onBack={() => setScreen('home')} onRestart={restart} mode="browse" onSelectProduct={setSelectedProduct} />
        )}
      </div>

      {/* Modal de detalhe do produto (renderiza por cima de tudo) */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onWhatsApp={(p) => {
          // Reproduz a lógica de mensagem WhatsApp pro modal
          const intro = 'Oi! Vim pelo app da Sirigaita 🌟 Vi o catálogo e me interessei.';
          const detail = `\n\nMe interessei especialmente por: *${p.name}* — ${p.price === null ? 'Sob consulta' : 'R$ ' + p.price.toFixed(2).replace('.', ',')}`;
          const ctx = filters.range && screen === 'result'
            ? `\n\nFaixa de investimento: ${RANGES_MAP[filters.range]?.label}`
            : '';
          window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(intro + detail + ctx + '\n\nPode me ajudar?')}`, '_blank');
        }}
      />
    </div>
  );
}
