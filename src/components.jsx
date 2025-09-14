export default function AnimatedLogo(){
  return (
    <div className="w-16 h-16 relative">
      <div className="logo-cube mx-auto" style={{ marginTop: -4 }}>
        <div className="logo-face front">H</div>
        <div className="logo-face back">S</div>
        <div className="logo-face left">R</div>
        <div className="logo-face right">O</div>
        <div className="logo-face top">E</div>
        <div className="logo-face bottom">! </div>
      </div>
    </div>
  );
}
