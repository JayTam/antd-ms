import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { ConfigProvider, InputNumber } from 'antd';
import cls from 'classnames';
import { isNil, isNumber, isString, omit } from 'lodash-es';
import { useComposeRef } from 'rc-util/lib/ref';

import type { Ref } from 'react';
import { forwardRef, useContext, useMemo, useRef, useState } from 'react';
import type { DigitProps, MsDigitRef } from './types';

import { useUpdateEffect } from 'ahooks';
import './index.less';

const Digit = forwardRef((props: DigitProps, ref: Ref<MsDigitRef>) => {
  const { className, style, onFocus, onBlur, onSearch, value, onChange, max, min, disabled } =
    props;
  const context = useContext(ConfigProvider.ConfigContext);
  const prefixCls = context.getPrefixCls();
  const innerRef = useRef<MsDigitRef>(null);
  const composeRef = useComposeRef(ref, innerRef);

  const [focused, setFocused] = useState(false);

  const disabledMinus = useMemo(() => {
    if (isNil(value)) return false;
    return Number(value) <= min;
  }, [value, min]);

  const disabledPlus = useMemo(() => {
    if (isNil(value)) return false;
    return Number(value) >= max;
  }, [value, max]);

  const findHandler = (direction: 'up' | 'down') => {
    const native = innerRef.current?.nativeElement;
    const scope =
      native?.closest?.(`.${prefixCls}-input-number`) ??
      native ??
      // legacy: input → wrap → input-number root
      innerRef.current?.parentElement?.parentElement ??
      null;

    return (
      scope?.querySelector(
        `.${prefixCls}-input-number-handler-wrap .${prefixCls}-input-number-handler-${direction}`,
      ) ??
      scope?.querySelector(
        `.${prefixCls}-input-number-actions .${prefixCls}-input-number-action-${direction}`,
      )
    );
  };

  /**
   * 点击新增：触发 InputNumber 内置 handler，保留非受控/精度/step 行为
   */
  const handleClickPlus: React.MouseEventHandler<HTMLSpanElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled || disabledPlus) return;
    const upElement = findHandler('up');
    upElement?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    upElement?.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
  };

  /**
   * 点击减少
   */
  const handleClickMinus: React.MouseEventHandler<HTMLSpanElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled || disabledMinus) return;
    const downElement = findHandler('down');
    downElement?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    downElement?.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
  };

  /**
   * 当范围变化时，如果超过范围自动重置到最接近的范围
   */
  useUpdateEffect(() => {
    if (isNil(value)) return;
    const numValue = isString(value) ? parseInt(value) : value;

    if (isNumber(min) && numValue < min) {
      onChange?.(min);
    }

    if (isNumber(max) && numValue > max) {
      onChange?.(max);
    }
  }, [max, min]);

  return (
    <span
      className={cls(
        'ms-digit',
        focused ? 'ms-digit-focused' : undefined,
        disabled ? 'ms-digit-disabled' : undefined,
        className,
      )}
      style={style}
    >
      <MinusOutlined
        className={cls(
          'ms-digit-btn',
          'ms-digit-minus-btn',
          disabled || disabledMinus ? 'ms-digit-btn-disabled' : undefined,
        )}
        onClick={handleClickMinus}
        role="button"
      />
      <InputNumber
        {...omit(props, 'onSearch')}
        variant="borderless"
        controls
        className="ms-digit-input"
        ref={composeRef}
        onChange={(event) => {
          onChange?.(event);
        }}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            // @ts-ignore
            onSearch?.(event.target.value);
          }
        }}
      />
      <PlusOutlined
        className={cls(
          'ms-digit-btn',
          'ms-digit-plus-btn',
          disabled || disabledPlus ? 'ms-digit-btn-disabled' : undefined,
        )}
        onClick={handleClickPlus}
        role="button"
      />
    </span>
  );
});

export default Digit;
