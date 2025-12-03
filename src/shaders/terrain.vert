// Terrain Vertex Shader
// Applies noise-based displacement to create natural terrain

uniform float uTime;
uniform float uDisplacementScale;
uniform float uNoiseScale;
uniform float uNoiseFrequency;

varying vec3 vPosition;
varying vec3 vNormal;
varying float vElevation;

// Simple noise function (can be replaced with more sophisticated noise)
float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  
  vec2 u = f * f * (3.0 - 2.0 * f);
  
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

// Fractal noise (octaves)
float fbm(vec2 st) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = uNoiseFrequency;
  
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(st * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  
  return value;
}

void main() {
  vPosition = position;
  
  // Calculate noise-based displacement
  vec2 noiseCoord = position.xz * uNoiseScale;
  float elevation = fbm(noiseCoord);
  
  // Apply displacement
  vec3 newPosition = position;
  newPosition.y += elevation * uDisplacementScale;
  
  // Calculate normal (simplified - could be improved with proper normal calculation)
  vec2 eps = vec2(0.01, 0.0);
  float hL = fbm((position.xz - eps.xy) * uNoiseScale);
  float hR = fbm((position.xz + eps.xy) * uNoiseScale);
  float hD = fbm((position.xz - eps.yx) * uNoiseScale);
  float hU = fbm((position.xz + eps.yx) * uNoiseScale);
  
  vec3 normal = normalize(vec3(
    (hL - hR) / (2.0 * eps.x),
    1.0,
    (hD - hU) / (2.0 * eps.x)
  ));
  
  vNormal = normal;
  vElevation = elevation;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}

