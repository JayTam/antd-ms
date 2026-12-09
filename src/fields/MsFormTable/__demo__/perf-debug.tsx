/**
 * title: 性能检测
 * description: 需要设置 EditableCell 的memo配置，待确认风险
 */
import { MsForm } from '@jaytam/antd-ms';

const genItem = (index: number) => {
  return {
    text1: index + '测试',
    text2: '哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈',
    user: 'example10@gmail.com',
    userM: ['example10@gmail.com', 'san.zhang@gmail.com'],
  };
};

export default () => {
  return (
    <MsForm
      initialValues={{
        list: new Array(100).fill(0).map((_, index) => genItem(index)),
      }}
      columns={[
        {
          title: '表格',
          valueType: 'formTable',
          dataIndex: 'list',
          fieldProps: {
            indexRender: (index: number) => index + 1,
            actions: ['up', 'down'],
            tableProps: {
              scroll: { y: 500 },
            },
          },
          columns: [
            {
              title: '输入text',
              dataIndex: 'text1',
              width: 100,
            },
            {
              title: '输入textArea',
              valueType: 'textArea',
              dataIndex: 'text2',
            },
            {
              title: '输入1',
              valueType: 'select',
              dataIndex: 'text3',
              valueEnum: {
                a: '测试1',
                b: '测试2',
              },
            },
            {
              title: '单选用户',
              valueType: 'select',
              dataIndex: 'user',
              valueEnum: {
                'example10@gmail.com': '刘强',
                'san.zhang@gmail.com': '张三',
              },
            },
            {
              title: '多选用户',
              valueType: 'select',
              dataIndex: 'userM',
              valueEnum: {
                'example10@gmail.com': '刘强',
                'san.zhang@gmail.com': '张三',
                'si.li@gmail.com': '李四',
              },
              fieldProps: { mode: 'multiple' },
            },
          ],
        },
      ]}
    />
  );
};
