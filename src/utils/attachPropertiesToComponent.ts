/** 给组件挂载额外的组件或者方法 */
export function attachPropertiesToComponent<C, P extends Record<string, any>>(
  Component: C,
  properties: P,
): C & P {
  const res = Component as any;
  for (const key in properties) {
    if (Object.prototype.hasOwnProperty.call(properties, key)) {
      res[key] = properties[key];
    }
  }
  return res;
}
