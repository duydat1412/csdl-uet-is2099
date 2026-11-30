import type {
  GradeEssayErrorCode,
  GradeEssayRequest,
  GradeEssayResponse,
} from '../../domain/essay/types';

function mapStatusToErrorCode(status: number): GradeEssayErrorCode {
  switch (status) {
    case 405:
      return 'method_not_allowed';
    case 400:
      return 'invalid_request';
    case 409:
      return 'stale_rubric';
    case 413:
      return 'too_large';
    case 429:
      return 'rate_limited';
    case 503:
      return 'unavailable';
    case 504:
      return 'timeout';
    default:
      return 'provider_error';
  }
}

export function describeEssayError(code: GradeEssayErrorCode, serverMessage?: string): string {
  switch (code) {
    case 'rate_limited':
      return 'Hệ thống đang chạm giới hạn lượt chấm (429). Bài nháp của bạn vẫn được giữ nguyên; hãy đợi giây lát rồi bấm Thử lại hoặc chuyển sang Tự chấm theo barem.';
    case 'unavailable':
      return (
        serverMessage ??
        'Dịch vụ chấm Groq chưa bật trên máy chủ. Bạn vẫn giữ nguyên bài viết và có thể Tự chấm theo barem ngay bên dưới.'
      );
    case 'timeout':
      return 'Quá thời gian phản hồi từ Groq (20 giây). Hãy bấm Thử lại hoặc dùng Tự chấm theo barem.';
    case 'stale_rubric':
      return 'Phiên bản barem đã được cập nhật. Hãy tải lại câu hỏi hoặc dùng Tự chấm theo barem.';
    case 'too_large':
      return 'Bài viết vượt quá giới hạn độ dài cho phép (12.000 ký tự). Hãy rút gọn bớt rồi chấm lại.';
    case 'invalid_request':
      return serverMessage ?? 'Yêu cầu chấm không hợp lệ. Vui lòng kiểm tra bài viết không để trống.';
    case 'network':
      return 'Không kết nối được tới máy chủ chấm bài (mất mạng hoặc gián đoạn). Bài viết vẫn được lưu cục bộ; bạn có thể Thử lại hoặc Tự chấm theo barem.';
    default:
      return (
        serverMessage ??
        'Phản hồi từ dịch vụ chấm chưa hợp lệ. Hãy bấm Thử lại hoặc chuyển sang Tự chấm theo barem.'
      );
  }
}

export async function requestEssayGrade(
  input: GradeEssayRequest,
  signal?: AbortSignal,
): Promise<GradeEssayResponse> {
  let response: Response;
  try {
    response = await fetch('/api/grade-essay', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
      signal,
    });
  } catch (err) {
    if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
      return { ok: false, code: 'network', message: 'Yêu cầu chấm đã bị hủy.' };
    }
    return { ok: false, code: 'network' };
  }

  let parsed: unknown = null;
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.toLowerCase().includes('application/json')) {
    try {
      parsed = await response.json();
    } catch {
      parsed = null;
    }
  } else {
    try {
      const text = await response.text();
      parsed = text.trim().startsWith('{') ? JSON.parse(text) : null;
    } catch {
      parsed = null;
    }
  }

  if (response.ok && parsed && typeof parsed === 'object' && (parsed as { ok?: unknown }).ok === true) {
    return parsed as GradeEssayResponse;
  }

  if (parsed && typeof parsed === 'object' && (parsed as { ok?: unknown }).ok === false) {
    const errRec = parsed as { code?: GradeEssayErrorCode; message?: string };
    return {
      ok: false,
      code: errRec.code ?? mapStatusToErrorCode(response.status),
      message: errRec.message,
    };
  }

  return {
    ok: false,
    code: mapStatusToErrorCode(response.status),
  };
}
