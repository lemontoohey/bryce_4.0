// Bryce Sky Vertex Shader
// Creates a large sphere for atmospheric rendering

varying vec3 vWorldPosition;
varying vec3 vNormal;
varying vec3 vViewDirection;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(normalMatrix * normal);
  
  vec4 viewPosition = viewMatrix * worldPosition;
  vViewDirection = normalize(-viewPosition.xyz);
  
  gl_Position = projectionMatrix * viewPosition;
}

