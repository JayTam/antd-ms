import { fireEvent, getByTestId, getByText, render, screen } from '@testing-library/react';
import { act, type ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { MsConfigProvider } from '../components';
import type { RenderResult } from '@testing-library/react';

type AsyncRenderResult<T extends (...args: any) => any> = ReturnType<T> extends Promise<any>
  ? T
  : (...args: Parameters<T>) => Promise<ReturnType<T>>;

/**
 * 将 render 改造成异步，组件库大部分组件需要用异步渲染
 * @param ui
 * @param options
 * @returns
 */
export const asyncRender: AsyncRenderResult<typeof render> = async (ui, options) => {
  let result: RenderResult;

  await act(async () => {
    result = render(ui, options);
  });

  return result!;
};

type SetupWrapperConfig = {
  wrapperReactRouter?: boolean;
  wrapperMsConfigProvider?: boolean;
};

/**
 * 预设了组件库的应用场景的 asyncRender，简化使用
 * @param ui
 * @param config
 * @returns
 */
export const asyncRenderPreset = async (
  ui: ReactNode,
  config: SetupWrapperConfig = {},
): Promise<RenderResult> => {
  const { wrapperMsConfigProvider, wrapperReactRouter = true } = config;
  const renderNode = wrapperMsConfigProvider ? <MsConfigProvider>{ui}</MsConfigProvider> : ui;
  const result = await asyncRender(<>{renderNode}</>, {
    wrapper: wrapperReactRouter ? MemoryRouter : undefined,
  });
  return result;
};

/**
 * 触发 antd select 组件中可选项的点击事件（兼容 antd5/6 DOM）
 * @param selectTestId 选择器testid，需通过 data-testid='network' 设置
 * @param optionLabel 选项的 label 名
 */
export async function fireClickAntSelectOption(
  selectTestId: string,
  optionLabel: string,
  container = document.body,
) {
  const select = getByTestId(container, selectTestId);

  await act(async () => {
    // antd5: .ant-select-selector；antd6: .ant-select-content / combobox input
    const selectDropdownTrigger =
      select.querySelector('.ant-select-selector') ||
      select.querySelector('.ant-select-content') ||
      select.querySelector('input.ant-select-input') ||
      select;
    fireEvent.mouseDown(selectDropdownTrigger);
    fireEvent.click(selectDropdownTrigger);
  });

  await act(async () => {
    const byTitle =
      (select.querySelector(`[title="${optionLabel}"]`) as HTMLElement | null) ||
      (document.querySelector(
        `.ant-select-dropdown:not(.ant-select-dropdown-hidden) [title="${optionLabel}"]`,
      ) as HTMLElement | null);
    const option =
      byTitle ||
      (document.querySelector(
        `.ant-select-item-option[title="${optionLabel}"]`,
      ) as HTMLElement | null) ||
      getByText(
        document.querySelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)') ||
          document.body,
        optionLabel,
      );
    fireEvent.click(option);
  });
}

/** antd6 下 suffix 图标常带 aria-hidden，优先用 class 查询 */
export function getAntIcon(name: string, scope: ParentNode = document) {
  return (
    (scope.querySelector(`.anticon-${name}`) as HTMLElement | null) ||
    screen.queryByRole('img', { name, hidden: true })
  );
}

/**
 * 单测等待时间
 * @param time
 * @returns
 */
export const sleepTest = (time: number) =>
  new Promise((resolve) => setTimeout(() => resolve(null), time));
