"""第 18 篇。默认只在本机展示示例。加 --send 才向 DeepSeek 发出一次可能计费的请求。"""
import argparse
import getpass
import json
import os
import sys
import warnings
from http.client import HTTPSConnection, HTTPException

HOST = "api.deepseek.com"
PATH = "/chat/completions"
PROMPT = "请只根据这段虚构资料起草一则内部活动介绍。资料为“海风夜读会，大家可以自愿带一本适合安静阅读的短书”。没有日期、地点、人数和报名方式资料，请全部列为待确认。语气亲切简洁，不要发布消息或补写未提供的信息。"
PAYLOAD = {
    "model": "deepseek-flash",
    "messages": [{"role": "user", "content": PROMPT}],
    "thinking": {"type": "disabled"},
    "max_tokens": 128,
    "stream": False,
}


def main():
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--send", action="store_true", help="向官方 API 发送一次示例，可能计费")
    args = parser.parse_args()
    print(f"POST https://{HOST}{PATH}")
    print(json.dumps(PAYLOAD, ensure_ascii=False, indent=2))
    if not args.send:
        print("仅预览，未联网。发送前请先检查内容、单价与账户余额。")
        return 0

    key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    if not key and sys.stdin.isatty():
        with warnings.catch_warnings():
            warnings.simplefilter("error", getpass.GetPassWarning)
            try:
                key = getpass.getpass("本次调用可能计费。输入 API 密钥（不回显，直接回车取消）：").strip()
            except (getpass.GetPassWarning, EOFError, KeyboardInterrupt):
                print("已取消，未发送。")
                return 1
    if not key or not key.isascii() or not key.isprintable() or " " in key:
        print("未提供有效格式的密钥，未发送。")
        return 1

    conn = HTTPSConnection(HOST, timeout=60)
    try:
        conn.request("POST", PATH, body=json.dumps(PAYLOAD, ensure_ascii=False).encode("utf-8"),
                     headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"})
        response = conn.getresponse()
        if response.status != 200:
            print(f"HTTP {response.status}，请对照第 20 篇查看原因。未自动重试。")
            return 1
        result = json.loads(response.read())
        choice = result["choices"][0]
        print("回复", choice["message"]["content"])
        print("结束原因", choice.get("finish_reason"), "用量", result.get("usage"))
    except (OSError, HTTPException, ValueError, KeyError, TypeError, IndexError):
        print("未能取得完整结果。请核对网络、服务状态和用量记录，避免重复请求。")
        return 1
    finally:
        conn.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
