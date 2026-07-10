const scenes = [
  { peak: 0.0 }, { peak: 0.25 }, { peak: 0.5 }, { peak: 0.75 }, { peak: 1.0 }
];

scenes.forEach(scene => {
  const peak = scene.peak;
  const start = peak - 0.4;
  const end = peak + 0.2;
  
  const scaleIn = [start, peak - 0.2, peak, peak + 0.1, end];
  const opacityIn = [start, start + 0.15, peak, peak + 0.05, peak + 0.1];
  const blurIn = [start, peak, peak + 0.1];
  
  console.log('peak', peak);
  console.log('scaleIn', scaleIn, scaleIn.every((v, i, a) => !i || v > a[i - 1]));
  console.log('opacityIn', opacityIn, opacityIn.every((v, i, a) => !i || v > a[i - 1]));
  console.log('blurIn', blurIn, blurIn.every((v, i, a) => !i || v > a[i - 1]));
});
