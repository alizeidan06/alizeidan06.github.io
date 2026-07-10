/* @ds-bundle: {"format":3,"namespace":"SifrDesignSystem_ae19d6","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Badge","sourcePath":"components/identity/Badge.jsx"},{"name":"Eyebrow","sourcePath":"components/identity/Eyebrow.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Stat","sourcePath":"components/surfaces/Stat.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"98e42570f4f4","components/forms/Input.jsx":"e7fb0ae23e75","components/identity/Badge.jsx":"fa15b85151cb","components/identity/Eyebrow.jsx":"72e385329a63","components/surfaces/Card.jsx":"acfbd2a6b522","components/surfaces/Stat.jsx":"d17d8486ace1","ui_kits/website/site-core.jsx":"38c0d2950ba5","ui_kits/website/site-end.jsx":"03a60b25e71c","ui_kits/website/site-mid.jsx":"da0bb60e8c8f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SifrDesignSystem_ae19d6 = window.SifrDesignSystem_ae19d6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Button — direct-response CTA. The primary variant is the signal-lime
 * block button with the signature hard offset shadow; on hover it lifts into
 * the block, on press it sits down into it.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  full = false,
  disabled = false,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: '0.8125rem',
      padding: '0.5rem 0.9rem',
      gap: '0.4rem'
    },
    md: {
      fontSize: '0.9375rem',
      padding: '0.75rem 1.4rem',
      gap: '0.5rem'
    },
    lg: {
      fontSize: '1.0625rem',
      padding: '1rem 1.9rem',
      gap: '0.6rem'
    }
  };
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes[size].gap,
    fontSize: sizes[size].fontSize,
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '0.01em',
    padding: sizes[size].padding,
    width: full ? '100%' : 'auto',
    borderRadius: 'var(--radius-2)',
    border: 'var(--border-w-2) solid var(--ink-900)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur) var(--ease-out)',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    boxSizing: 'border-box'
  };
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--accent-on)',
      boxShadow: 'var(--shadow-block-sm)'
    },
    ink: {
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      boxShadow: 'var(--shadow-block-sm)',
      borderColor: 'var(--ink-900)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--ink-900)',
      boxShadow: 'none'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-900)',
      border: 'var(--border-w-2) solid transparent',
      boxShadow: 'none'
    }
  };
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const hasBlock = variant === 'primary' || variant === 'ink';
  const dynamic = {};
  if (!disabled && hasBlock) {
    if (press) {
      dynamic.transform = 'translate(3px,3px)';
      dynamic.boxShadow = '0 0 0 var(--ink-900)';
    } else if (hover) {
      dynamic.transform = 'translate(-1px,-1px)';
      dynamic.boxShadow = '4px 4px 0 var(--ink-900)';
    }
  }
  if (!disabled && hover && variant === 'primary') dynamic.background = 'var(--accent-hover)';
  if (!disabled && hover && variant === 'outline') dynamic.background = 'var(--paper-sunken)';
  if (!disabled && hover && variant === 'ghost') dynamic.background = 'var(--paper-sunken)';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...variants[variant],
      ...dynamic,
      ...style
    }
  }, rest), iconLeft, /*#__PURE__*/React.createElement("span", null, children), iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Input — text field with mono label, hairline border, lime focus ring.
 * Pairs with the Button for lead-capture forms.
 */
function Input({
  label,
  hint,
  error,
  type = 'text',
  tone = 'ink',
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inverse = tone === 'inverse';
  const fieldId = id || (label ? `in-${String(label).toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const borderColor = error ? 'var(--negative)' : focus ? inverse ? 'var(--signal-500)' : 'var(--ink-900)' : inverse ? 'var(--border-on-ink)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.45rem',
      width: '100%',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-eyebrow)',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '1rem',
      fontWeight: 500,
      color: inverse ? 'var(--paper)' : 'var(--ink-900)',
      background: inverse ? 'var(--surface-ink-raised)' : 'var(--paper-raised)',
      padding: '0.8rem 1rem',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-2)',
      outline: 'none',
      boxShadow: focus ? '0 0 0 3px rgba(200,245,66,0.45)' : 'none',
      transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
      boxSizing: 'border-box',
      width: '100%'
    }
  }, rest)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: error ? 'var(--negative)' : inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/identity/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Badge — compact status/label pill. `signal` is the lime emphasis badge;
 * `solid` is ink; `outline` is hairline; semantic tones for UI states.
 */
function Badge({
  children,
  variant = 'outline',
  size = 'md',
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: '0.6875rem',
      padding: '0.15rem 0.5rem'
    },
    md: {
      fontSize: '0.6875rem',
      padding: '0.25rem 0.6rem'
    }
  };
  const variants = {
    signal: {
      background: 'var(--accent)',
      color: 'var(--accent-on)',
      border: '1.5px solid var(--ink-900)'
    },
    solid: {
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      border: '1.5px solid var(--ink-900)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--ink-800)',
      border: '1.5px solid var(--ink-200)'
    },
    positive: {
      background: 'rgba(47,191,113,0.14)',
      color: '#1B7D4A',
      border: '1.5px solid rgba(47,191,113,0.4)'
    },
    negative: {
      background: 'rgba(229,72,77,0.12)',
      color: '#B4282C',
      border: '1.5px solid rgba(229,72,77,0.4)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.35em',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: sizes[size].fontSize,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      lineHeight: 1.4,
      padding: sizes[size].padding,
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/identity/Badge.jsx", error: String((e && e.message) || e) }); }

// components/identity/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Eyebrow — the small uppercase mono kicker that sits above headlines.
 * Optionally prefixed with the sparkle mark.
 */
function Eyebrow({
  children,
  mark = true,
  tone = 'ink',
  style,
  ...rest
}) {
  const color = tone === 'inverse' ? 'var(--text-on-ink-muted)' : 'var(--ink-600)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.55em',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-eyebrow)',
      fontWeight: 700,
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color,
      ...style
    }
  }, rest), mark && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '0.7em',
      height: '0.7em',
      flex: 'none',
      background: tone === 'inverse' ? 'var(--accent)' : 'var(--ink-900)',
      clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)'
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/identity/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Card — flat paper surface with structural ink border. The `block`
 * variant carries the signature hard offset shadow; `ink` is the dark callout.
 */
function Card({
  children,
  variant = 'default',
  interactive = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const variants = {
    default: {
      background: 'var(--surface-card)',
      border: '1.5px solid var(--border-hairline)',
      color: 'var(--text-body)',
      boxShadow: 'var(--shadow-card)'
    },
    block: {
      background: 'var(--surface-card)',
      border: 'var(--border-w-2) solid var(--ink-900)',
      color: 'var(--text-body)',
      boxShadow: 'var(--shadow-block)'
    },
    ink: {
      background: 'var(--surface-ink)',
      border: 'var(--border-w-2) solid var(--ink-900)',
      color: 'var(--text-on-ink-strong)',
      boxShadow: 'none'
    },
    flat: {
      background: 'var(--surface-sunken)',
      border: '1.5px solid transparent',
      color: 'var(--text-body)',
      boxShadow: 'none'
    }
  };
  const dyn = {};
  if (interactive && hover) {
    if (variant === 'block') {
      dyn.transform = 'translate(-2px,-2px)';
      dyn.boxShadow = '7px 7px 0 var(--ink-900)';
    } else {
      dyn.transform = 'translateY(-2px)';
      dyn.borderColor = 'var(--ink-900)';
    }
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 'var(--radius-3)',
      padding: 'var(--space-6)',
      transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out)',
      cursor: interactive ? 'pointer' : 'default',
      boxSizing: 'border-box',
      ...variants[variant],
      ...dyn,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * sifr Stat — the oversized proof number in Anton display type. The brand's
 * core "proof" unit. Value is huge; label is small mono underneath.
 */
function Stat({
  value,
  label,
  sub,
  accent = false,
  tone = 'ink',
  align = 'left',
  style,
  ...rest
}) {
  const inverse = tone === 'inverse';
  const valueColor = accent ? inverse ? 'var(--accent)' : 'var(--ink-900)' : inverse ? 'var(--paper)' : 'var(--ink-900)';
  const labelColor = inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.35rem',
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(2.75rem, 6vw, 4.5rem)',
      lineHeight: 0.9,
      letterSpacing: '0.01em',
      color: valueColor,
      textTransform: 'uppercase'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-eyebrow)',
      fontWeight: 700,
      letterSpacing: '0.10em',
      textTransform: 'uppercase',
      color: labelColor,
      maxWidth: '22ch'
    }
  }, label), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      lineHeight: 1.5,
      color: inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)',
      maxWidth: '26ch'
    }
  }, sub));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Stat.jsx", error: String((e && e.message) || e) }); }

// Website source files are loaded directly by ui_kits/website/index.html after this design-system bundle.
// Keeping this bundle component-only prevents stale prototype copy from shadowing current site code.

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Stat = __ds_scope.Stat;

})();
