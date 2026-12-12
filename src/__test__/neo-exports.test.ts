import * as AntdNeo from '../index';

describe('antd-neo primary Neo* exports & Ms* compatibility aliases', () => {
  const pairs: [keyof typeof AntdNeo, keyof typeof AntdNeo][] = [
    ['NeoActionButton', 'MsActionButton'],
    ['NeoActions', 'MsActions'],
    ['NeoConfigProvider', 'MsConfigProvider'],
    ['NeoConfirm', 'MsConfirm'],
    ['NeoCopy', 'MsCopy'],
    ['NeoDescriptions', 'MsDescriptions'],
    ['NeoDrawer', 'MsDrawer'],
    ['NeoEmpty', 'MsEmpty'],
    ['NeoField', 'MsField'],
    ['NeoForm', 'MsForm'],
    ['NeoIconFont', 'MsIconFont'],
    ['NeoLayout', 'MsLayout'],
    ['NeoModal', 'MsModal'],
    ['NeoPage', 'MsPage'],
    ['NeoSearch', 'MsSearch'],
    ['NeoStatus', 'MsStatus'],
    ['NeoTable', 'MsTable'],
    ['NeoTitle', 'MsTitle'],
    ['NeoCodeEditor', 'MsCodeEditor'],
    ['NeoDiffEditor', 'MsDiffEditor'],
    ['NeoRichText', 'MsRichText'],
    ['antdNeoTheme', 'antdMsTheme'],
  ];

  it.each(pairs)('exports %s strictly identical to compatibility alias %s', (neoKey, msKey) => {
    expect(AntdNeo[neoKey]).toBeDefined();
    expect(AntdNeo[neoKey]).toBe(AntdNeo[msKey]);
  });
});
