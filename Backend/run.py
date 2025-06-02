import uvicorn

from app.core.config import settings


def main() -> None:
    """Run the application."""
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=settings.PORT,
        reload=True,
        log_level="debug" if settings.DEBUG else "info",
    )


if __name__ == "__main__":
    main()
