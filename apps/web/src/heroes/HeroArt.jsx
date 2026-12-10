import { displayName } from './heroDossiers.js';
import './heroArt.css';

const catalogArt = {
  Superman: { file: 'superman.jpg', focus: '50% 10%' },
  Batman: { file: 'batman.jpg', focus: '50% 29%' },
  'Wonder Woman': { file: 'wonder-woman.png', focus: '50% 28%' },
  Flash: { file: 'flash.jpg', focus: '50% 27%' },
  Aquaman: { file: 'aquaman.jpg', focus: '50% 35%' },
  'Green Lantern': { file: 'green-lantern.jpg', focus: '50% 24%' },
  Cyborg: { file: 'cyborg.jpg', focus: '50% 5%' },
  'Martian Manhunter': { file: 'martian-manhunter.jpg', focus: '50% 20%' },
  Shazam: { file: 'shazam.jpg', focus: '50% 24%' },
  'Green Arrow': { file: 'green-arrow.jpg', focus: '50% 24%' },
  'Black Canary': { file: 'black-canary.jpg', focus: '50% 24%' },
  Hawkman: { file: 'hawkman.jpg', focus: '50% 30%' },
  Hawkgirl: { file: 'hawkgirl.jpg', focus: '50% 26%' },
  'Spider-Man': { file: 'spider-man.jpg', focus: '50% 37%' },
  'Iron Man': { file: 'iron-man.jpg', focus: '50% 30%' },
  'Captain America': { file: 'captain-america.jpg', focus: '50% 42%' },
  Thor: { file: 'thor.jpg', focus: '50% 31%' },
  Hulk: { file: 'hulk.jpg', focus: '50% 40%' },
  'Black Widow': { file: 'black-widow.jpg', focus: '50% 24%' },
  Hawkeye: { file: 'hawkeye.jpg', focus: '50% 21%' },
  'Doctor Strange': { file: 'doctor-strange.jpg', focus: '50% 33%' },
  'Scarlet Witch': { file: 'scarlet-witch.jpg', focus: '50% 22%' },
  Vision: { file: 'vision.jpg', focus: '50% 8%' },
  Falcon: { file: 'falcon.jpg', focus: '50% 27%' },
  'Winter Soldier': { file: 'winter-soldier.jpg', focus: '50% 26%' },
  'Ant-Man': { file: 'ant-man.jpg', focus: '50% 54%' },
  Wasp: { file: 'wasp.jpg', focus: '50% 34%' },
  'Captain Marvel': { file: 'captain-marvel.jpg', focus: '50% 28%' },
  'Black Panther': { file: 'black-panther.jpg', focus: '50% 29%' },
  Daredevil: { file: 'daredevil.png', focus: '50% 29%' },
  Punisher: { file: 'punisher.jpg', focus: '50% 26%' },
};

function HeroImage({ art, eager }) {
  return <img src={`/hero-catalog-board/${art.file}`} alt="" loading={eager ? 'eager' : 'lazy'} style={{ objectPosition: art.focus }} />;
}

export function HeroThumbnail({ nome }) {
  const art = catalogArt[nome];
  return (
    <span className="quartel-row__portrait" aria-hidden="true">
      {art ? <HeroImage art={art} /> : nome.slice(0, 2)}
    </span>
  );
}

export function HeroArt({ nome, detail = false, eager = false }) {
  const art = catalogArt[nome];
  const style = nome.toLowerCase().replaceAll(' ', '-');
  return (
    <div className={`quartel-art quartel-art--${style}${detail ? ' quartel-art--detail' : ''}`} aria-hidden="true">
      {art ? (
        <HeroImage art={art} eager={eager} />
      ) : (
        <span className="quartel-art__type">{displayName(nome)}</span>
      )}
    </div>
  );
}
