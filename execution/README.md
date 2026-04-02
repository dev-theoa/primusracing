# execution/

Place your deterministic Python scripts here.

### Conventions

- One script = one well-defined job (scrape a site, export to Sheets, etc.)
- Scripts read config / secrets from `../.env` via `python-dotenv`
- Scripts write intermediates to `../.tmp/`, never to cloud directly
- Scripts are self-contained, well-commented, and testable in isolation
- Follow the self-annealing loop: fix → test → update the directive

### Template snippet

```python
import os
from dotenv import load_dotenv

load_dotenv()  # loads ../.env

API_KEY = os.getenv("MY_API_KEY")
```
