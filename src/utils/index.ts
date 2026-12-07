// @jaytam/request-ms 已废弃（见 packages/ms-request）；2.x 仍再导出以兼容，3.0 将移除
/** @deprecated 请直接依赖业务侧请求封装；本再导出将在 3.0.0 移除 */
export * from '@jaytam/request-ms';

export * from './base';
export { attachPropertiesToComponent } from './attachPropertiesToComponent';
export { default as msOrderFlavorRequest } from './flavor';
export * from './form';
export { valueEnumToOptions, valueEnumToMap } from './valueEnum';
export type {
  FieldValueEnumType,
  SchemaValueEnumMap,
  SchemaValueEnumObj,
  SchemaValueEnumType,
  ValueEnumFieldNames,
} from './valueEnum';
