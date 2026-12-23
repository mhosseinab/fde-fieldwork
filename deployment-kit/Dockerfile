FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN mkdir -p /app/state && chown -R 10001:10001 /app
USER 10001:10001
EXPOSE 8081
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8081/healthz', timeout=2).read()"
CMD ["sh", "-c", "python app.py --db /app/state/northstar.sqlite3 ingest && exec python app.py --db /app/state/northstar.sqlite3 serve --host 0.0.0.0 --port 8081"]
