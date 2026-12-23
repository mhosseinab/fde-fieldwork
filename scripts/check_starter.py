"""Verify that unfinished learner functions fail for the intended reason."""
import re
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
result = subprocess.run([sys.executable, "test_workflow.py", "--implementation", "starter"],
                        cwd=root / "deployment-kit", capture_output=True, text=True)
output = result.stdout + result.stderr
if result.returncode == 0 or "NotImplementedError" not in output or any(x in output for x in ("ModuleNotFoundError", "ImportError", "SyntaxError")):
    print(output)
    raise SystemExit("The learner starter did not fail for the expected unfinished milestones.")
summary = re.search(r"FAILED \([^\n]+\)", output)
print("Unfinished starter is detected by its contract tests: " + (summary.group() if summary else "NotImplementedError"))
