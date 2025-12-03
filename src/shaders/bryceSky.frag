// Bryce Sky Fragment Shader
// Mimics the signature "Bryce Sky Lab" atmospheric gradients
// Classic Bryce 4.0 sky with horizon glow and atmospheric perspective

uniform vec3 uTopColor;      // Sky color at zenith
uniform vec3 uHorizonColor;  // Sky color at horizon
uniform vec3 uGroundColor;   // Ground color (below horizon)
uniform float uHorizonHeight; // Horizon line position (-1 to 1)
uniform float uGlowIntensity; // Horizon glow intensity
uniform float uTime;         // For animated effects (optional)

varying vec3 vWorldPosition;
varying vec3 vNormal;
varying vec3 vViewDirection;

// Smooth step function for gradient blending
float smoothStep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

void main() {
  // Calculate vertical position (-1 at bottom, 1 at top)
  float verticalPos = vViewDirection.y;
  
  // Horizon line with smooth transition
  float horizonLine = uHorizonHeight;
  float horizonBlend = smoothStep(horizonLine - 0.1, horizonLine + 0.1, verticalPos);
  
  // Sky gradient (above horizon)
  vec3 skyColor = mix(uHorizonColor, uTopColor, smoothStep(horizonLine, 1.0, verticalPos));
  
  // Ground color (below horizon)
  vec3 finalColor = mix(uGroundColor, skyColor, horizonBlend);
  
  // Add horizon glow
  float glowDistance = abs(verticalPos - horizonLine);
  float glow = exp(-glowDistance * 10.0) * uGlowIntensity;
  vec3 glowColor = mix(uHorizonColor, vec3(1.0, 0.8, 0.6), 0.5); // Warm glow
  finalColor += glowColor * glow;
  
  // Atmospheric perspective (distance fog effect)
  float distance = length(vWorldPosition);
  float fogFactor = smoothStep(50.0, 200.0, distance);
  finalColor = mix(finalColor, uHorizonColor, fogFactor * 0.3);
  
  gl_FragColor = vec4(finalColor, 1.0);
}

