package com.example.swaggerai.infrastructure.logging;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class LoggerFactoryAdapter {

    private LoggerFactoryAdapter() {
    }

    public static Logger getLogger(Class<?> type) {
        return LoggerFactory.getLogger(type);
    }
}
