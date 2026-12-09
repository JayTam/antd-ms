/**
 * title: 点击编辑
 * description: 鼠标点击时进入编辑态
 */
import { MsForm } from '@jaytam/antd-ms';

export default () => {
  return (
    <MsForm
      initialValues={{
        list: [
          {
            text1: '测试99999',
            text2: '哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈',
            user: 'example10@gmail.com',
            userM: ['example10@gmail.com', 'san.zhang@gmail.com'],
          },
          {
            text1: '测试99999',
            text2: '哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈',
          },
        ],
      }}
      columns={[
        {
          // title: '表格',
          valueType: 'formTable',
          dataIndex: 'list',
          mode: 'clickEdit',
          fieldProps: {
            actions: ['up', 'down', 'del'],
            onMove: console.log,
          },
          columns: [
            {
              title: '输入text',
              dataIndex: 'text1',
              width: 100,
              fieldProps: {
                // readOnly: true,
              },
            },
            {
              title: '输入textArea',
              valueType: 'textArea',
              dataIndex: 'text2',
              fieldProps: {
                // readOnly: true,
              },
            },
            {
              title: '输入1',
              valueType: 'select',
              dataIndex: 'text3',
              valueEnum: {
                a: '测试1',
                b: '测试2',
              },
              fieldProps: {
                // readOnly: true,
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
