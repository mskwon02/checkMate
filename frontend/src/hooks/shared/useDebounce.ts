import { useEffect, useState } from 'react';

/**
 * @param fn - 스로틀링 할 함수
 * @param debounceMs - 디바운스 간격 (millisecond 단위), 기본값 500ms
 */

export const useDebounce = <T>(value: T, debounceMs = 500): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  // 값이 바뀔때마다 timer 재설정 -> 이전에 설정된 timer는 클리어 -> debounceMs 이후에만 debouncedValue 업데이트됨
  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), debounceMs);

    return () => {
      clearTimeout(timerId);
    };
  }, [value, debounceMs]);

  return debouncedValue;
};
